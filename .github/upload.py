import asyncio
import os
import stat
import subprocess
from pathlib import Path, PurePosixPath
from uuid import uuid4

import asyncssh

TARGET = PurePosixPath("/kubejs")
ALLOWED_DIRS = {"data", "server_scripts", "startup_scripts"}
EXCLUDED = {"server_scripts/helper_commands.js"}


def tracked_files():
    names = subprocess.check_output(["git", "ls-files", "-z"]).decode().split("\0")
    files = []
    for name in filter(None, names):
        path = PurePosixPath(name)
        if name in EXCLUDED or (path.parts[0] not in ALLOWED_DIRS and name != "config/common.json"):
            continue
        local = Path(name)
        if local.is_symlink() or not local.is_file():
            raise ValueError(f"Expected a regular file: {name}")
        files.append((local, TARGET / path))
    return files


async def plan_changes(sftp, files):
    root = await sftp.lstat(str(TARGET))
    if not stat.S_ISDIR(root.permissions or 0):
        raise ValueError("Expected a KubeJS directory")

    parents = {parent for _, remote in files for parent in remote.parents if TARGET in parent.parents}
    directories = [TARGET, *sorted(parents, key=lambda path: (len(path.parts), path))]
    listings = {}
    missing = []
    for directory in directories:
        if directory != TARGET:
            attrs = listings[directory.parent].get(directory.name)
            if attrs is None:
                missing.append(directory)
                listings[directory] = {}
                continue
            if not stat.S_ISDIR(attrs.permissions or 0):
                raise ValueError(f"Expected a directory: {directory}")
        listings[directory] = {entry.filename: entry.attrs for entry in await sftp.readdir(str(directory))}

    parallel = asyncio.Semaphore(24)

    async def differs(local, remote):
        attrs = listings[remote.parent].get(remote.name)
        if attrs is None:
            return True
        if not stat.S_ISREG(attrs.permissions or 0):
            raise ValueError(f"Expected a regular server file: {remote}")
        data = local.read_bytes()
        text_file = local.suffix in {".js", ".json"} or ".js." in local.name
        if text_file:
            # Windows and Linux checkouts may represent the same script with different newlines.
            data = data.replace(b"\r\n", b"\n")
        max_size = len(data) + (data.count(b"\n") if text_file else 0)
        if attrs.size is None or not len(data) <= attrs.size <= max_size:
            return True
        async with parallel:
            async with sftp.open(str(remote), "rb") as file:
                remote_data = await file.read(attrs.size + 1)
        if text_file:
            remote_data = remote_data.replace(b"\r\n", b"\n")
        return remote_data != data

    changed = await asyncio.gather(*(differs(*pair) for pair in files))
    return missing, [pair for pair, needs_upload in zip(files, changed) if needs_upload]


async def main():
    host = os.environ["SFTP_HOST"]
    port = int(os.environ["SFTP_PORT"])
    key_type, key_data = os.environ["SFTP_HOST_KEY"].split()[:2]
    address = f"[{host}]:{port}" if port != 22 else host
    known_hosts = f"{address} {key_type} {key_data}\n".encode()
    files = tracked_files()
    async with asyncssh.connect(
        host, port=port, username=os.environ["SFTP_USER"], password=os.environ["SFTP_PASSWORD"],
        known_hosts=known_hosts, client_keys=[], agent_path=None, connect_timeout=30,
    ) as connection:
        async with connection.start_sftp_client() as sftp:
            missing, changed = await plan_changes(sftp, files)
            print(f"Unchanged: {len(files) - len(changed)}. New or different: {len(changed)}.", flush=True)
            if os.environ.get("VERIFY_ONLY") == "true":
                print("Preview complete. No files uploaded.")
                return
            for directory in missing:
                await sftp.mkdir(str(directory))
            for local, remote in changed:
                temporary = remote.with_name(f".kubejs-upload-{uuid4().hex}.tmp")
                try:
                    await sftp.put(local, str(temporary))
                    await sftp.posix_rename(str(temporary), str(remote))
                except (asyncssh.SFTPError, OSError):
                    try:
                        await sftp.remove(str(temporary))
                    except asyncssh.SFTPError:
                        pass
                    raise
            print(f"Uploaded: {len(changed)}.")


if __name__ == "__main__":
    asyncio.run(main())

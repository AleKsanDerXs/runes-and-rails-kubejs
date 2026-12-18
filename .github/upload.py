import base64
import hashlib
import os
from pathlib import Path, PurePosixPath
import stat
import subprocess
import paramiko

host = os.environ["SFTP_HOST"]
port = int(os.environ["SFTP_PORT"])
key_type, key_data = os.environ["SFTP_HOST_KEY"].split()[:2]
key = paramiko.PKey.from_type_string(key_type, base64.b64decode(key_data))
client = paramiko.SSHClient()
client.get_host_keys().add(f"[{host}]:{port}" if port != 22 else host, key_type, key)
client.set_missing_host_key_policy(paramiko.RejectPolicy())
client.connect(host, port=port, username=os.environ["SFTP_USER"], password=os.environ["SFTP_PASSWORD"], look_for_keys=False, allow_agent=False, timeout=30)
sftp = client.open_sftp()
try:
    if os.environ.get("VERIFY_ONLY") == "true":
        digest = hashlib.sha256()
        for name in ("server_scripts/SABRecipesW2.js", "startup_scripts/sabra_ingots.js"):
            with sftp.open("/kubejs/" + name, "rb") as remote_file:
                digest.update(remote_file.read())
                digest.update(b"\0")
        if digest.hexdigest() != os.environ["SFTP_VERIFY_SHA256"]:
            raise RuntimeError("Destination does not match the expected production snapshot")
        print("SFTP destination matches production snapshot")
        raise SystemExit(0)
    paths = subprocess.check_output(["git", "ls-files", "-z"]).decode().split("\0")
    allowed = {"data", "server_scripts", "startup_scripts"}
    for name in filter(None, paths):
        path = PurePosixPath(name)
        if not (path.parts[0] in allowed or name == "config/common.json"):
            continue
        local = Path(name)
        if not local.is_file() or local.is_symlink():
            raise ValueError(f"Invalid file: {name}")
        remote = PurePosixPath("/kubejs") / path
        current = PurePosixPath("/kubejs")
        for part in path.parts[:-1]:
            current /= part
            try:
                info = sftp.stat(str(current))
                if not stat.S_ISDIR(info.st_mode):
                    raise ValueError(f"Not a directory: {current}")
            except FileNotFoundError:
                sftp.mkdir(str(current))
        sftp.put(str(local), str(remote))
        print(f"Uploaded {name}", flush=True)
finally:
    sftp.close()
    client.close()

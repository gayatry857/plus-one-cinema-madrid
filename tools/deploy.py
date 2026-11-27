"""Update the live Plus One Cinema site on Azure from this folder.

    python tools/deploy.py

Needs Node and the Azure CLI, signed in (`az login`). Pushing to GitHub does
NOT update the live site; this does.
"""

import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GROUP, ACCOUNT = "plus-one-cinema-rg", "plusonecinema6866"


def run(*args: str, **kwargs):
    return subprocess.run([shutil.which(args[0]), *args[1:]], cwd=ROOT, check=True, **kwargs)


def main() -> None:
    run("npm", "run", "build")
    # The storage key is read fresh each time and never written anywhere.
    key = run("az", "storage", "account", "keys", "list", "-g", GROUP, "-n", ACCOUNT,
              "--query", "[0].value", "-o", "tsv", capture_output=True, text=True).stdout.strip()
    run("az", "storage", "blob", "upload-batch", "--overwrite", "--source", "dist",
        "--destination", "$web", "--account-name", ACCOUNT, "--account-key", key,
        "--no-progress", "-o", "none")
    print("Live site updated.")


if __name__ == "__main__":
    main()

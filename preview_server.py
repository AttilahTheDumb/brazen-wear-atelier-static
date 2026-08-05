#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.13"
# dependencies = []
# ///

# ─── How to run ───
# 1. Install uv (if not installed):
#      curl -LsSf https://astral.sh/uv/install.sh | sh
# 2. Run directly (no venv, no pip install needed):
#      uv run preview_server.py
# 3. Or make executable and run:
#      chmod +x preview_server.py && ./preview_server.py
# ──────────────────

from __future__ import annotations

from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Final

HOST: Final = "127.0.0.1"
PORT: Final = 8773
ROOT: Final = Path(__file__).resolve().parent
NOT_FOUND_PAGE: Final = ROOT / "404.html"


class BrazenPreviewHandler(SimpleHTTPRequestHandler):
    """Serve the staging source with its branded unknown-route response."""

    def __init__(self, *args: str, **kwargs: str) -> None:
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_error(
        self,
        code: int,
        message: str | None = None,
        explain: str | None = None,
    ) -> None:
        if code != HTTPStatus.NOT_FOUND:
            super().send_error(code, message, explain)
            return

        content = NOT_FOUND_PAGE.read_bytes()
        self.send_response(HTTPStatus.NOT_FOUND)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)


def main() -> None:
    """Run the isolated local preview until interrupted."""

    with ThreadingHTTPServer((HOST, PORT), BrazenPreviewHandler) as server:
        print(f"Brazen preview: http://{HOST}:{PORT}/index.html")
        server.serve_forever()


if __name__ == "__main__":
    main()

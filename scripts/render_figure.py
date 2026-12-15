"""figkit-html の図を、手元の Chrome で実寸の 2 倍の PNG にする（Python 3.10+）。

    python scripts/render_figure.py cases/daily-email-triage/cover.html cases/daily-email-triage/cover.png

通常の Chrome とは別の一時プロファイルを使う。場所を指定する場合は CHROME_BIN。
"""
import argparse
import os
from pathlib import Path
import re
import shutil
import struct
import subprocess
import tempfile

SCALE = 2


def find_chrome():
    if binary := os.environ.get("CHROME_BIN"):
        # Git Bash で設定した /c/Program Files/... も受け付ける。
        if os.name == "nt":
            binary = re.sub(r"^/([A-Za-z])/", r"\1:/", binary)
        return binary
    for key in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA"):
        if base := os.environ.get(key):
            path = Path(base) / "Google/Chrome/Application/chrome.exe"
            if path.is_file():
                return str(path)
    for name in ("chrome", "google-chrome", "chromium"):
        if binary := shutil.which(name):
            return binary
    raise FileNotFoundError("Chrome が見つかりません。CHROME_BIN に実行ファイルを指定してください。")


def render(source, target):
    url = source.resolve(strict=True).as_uri()
    with tempfile.TemporaryDirectory(prefix="figkit-", ignore_cleanup_errors=True) as tmp:
        profile = Path(tmp) / "profile"
        image = Path(tmp) / "figure.png"
        args = [
            find_chrome(), "--headless", "--disable-gpu", "--hide-scrollbars",
            "--no-first-run", "--no-default-browser-check", "--disable-background-networking",
            f"--user-data-dir={profile}", f"--force-device-scale-factor={SCALE}",
            "--virtual-time-budget=3000",
        ]

        def chrome(*flags):
            result = subprocess.run([*args, *flags, url], capture_output=True, timeout=45)
            if result.returncode:
                raise RuntimeError(f"Chrome 終了コード {result.returncode}\n"
                                   + result.stderr.decode("utf-8", "replace")[-1500:])
            return result

        # 最初は CSS の固有幅で組ませ、画像・フォント・矢印の準備後の寸法だけを使う。
        info = chrome("--dump-dom")
        dom = info.stdout.decode("utf-8", "replace")
        error = re.search(r'data-figure-error="([^"]+)"', dom)
        if error:
            raise RuntimeError(error[1])
        size = re.search(r'data-figure-size="(\d+),(\d+)"', dom)
        if not size:
            raise RuntimeError("図の寸法が取得できません。figkit.js の読み込みを確認してください。\n"
                               + info.stderr.decode("utf-8", "replace")[-1000:])
        width, height = map(int, size.groups())
        shot = chrome(f"--window-size={width},{height}", f"--screenshot={image}")
        if not image.is_file():
            raise RuntimeError("Chrome が PNG を書き出しませんでした。\n"
                               + shot.stderr.decode("utf-8", "replace")[-1000:])
        # Chrome が失敗しても前の図を壊さない。
        png = image.read_bytes()
        if not png.startswith(b"\x89PNG\r\n\x1a\n") or len(png) < 24:
            raise RuntimeError("Chrome の出力が PNG ではありません。")
        pixels = struct.unpack(">II", png[16:24])
        if pixels != (width * SCALE, height * SCALE):
            raise RuntimeError(f"PNG の寸法が合いません。{pixels}（想定 {width*SCALE} × {height*SCALE}）")
        target.write_bytes(png)
        print(f"{target}  {pixels[0]} x {pixels[1]} px")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path)
    parser.add_argument("png", type=Path)
    options = parser.parse_args()
    if options.png.suffix.lower() != ".png":
        parser.error("出力先には .png を指定してください。")
    try:
        render(options.html, options.png)
    except (OSError, RuntimeError, subprocess.TimeoutExpired) as exc:
        parser.exit(1, f"{exc}\n")

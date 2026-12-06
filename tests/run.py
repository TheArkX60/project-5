"""Runs every page in tests/ in headless Chrome and prints the results.

Usage (from anywhere):  python tests/run.py
Optional:               python tests/run.py layout          (only pages whose name contains "layout")
                        CHROME="C:/path/to/chrome.exe" python tests/run.py

Each test page serves the real game from the project root, runs checks in the page, and writes lines
beginning PASS or FAIL into <pre id="out">. This script reads that text from the page's DOM, so nothing
needs installing beyond Python 3 and Chrome (or Chromium/Edge).

Animations do not play in headless Chrome's virtual clock, so these tests check rules, data, and timing
flow, not how motion looks. Real touch, real sound, and real phones are checked by hand
(see final-checklist.md).
"""
import functools
import html
import http.server
import os
import re
import shutil
import subprocess
import sys
import threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TESTS = os.path.join(ROOT, 'tests')

CHROME_CANDIDATES = [
    os.environ.get('CHROME'),
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    shutil.which('google-chrome'), shutil.which('chromium'), shutil.which('chromium-browser'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
]


def find_chrome():
    for path in CHROME_CANDIDATES:
        if path and os.path.exists(path):
            return path
    sys.exit('Chrome not found. Set the CHROME environment variable to its path.')


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else ''
    chrome = find_chrome()
    handler = functools.partial(QuietHandler, directory=ROOT)
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()

    pages = sorted(f for f in os.listdir(TESTS) if f.endswith('.html') and only in f)
    total_fail = 0
    for page in pages:
        text = open(os.path.join(TESTS, page), encoding='utf-8').read()
        match = re.search(r'name="test-budget" content="(\d+)"', text)
        budget = match.group(1) if match else '30000'   # virtual milliseconds the page may use
        cmd = [chrome, '--headless=new', '--disable-gpu', '--window-size=400,800',
               f'--virtual-time-budget={budget}', '--dump-dom', f'http://127.0.0.1:{port}/tests/{page}']
        try:
            out = subprocess.run(cmd, capture_output=True, text=True, timeout=300).stdout
        except subprocess.TimeoutExpired:
            print(f'\n== {page}: TIMED OUT'); total_fail += 1
            continue
        found = re.search(r'<pre id="out">(.*?)</pre>', out, re.S)
        body = html.unescape(found.group(1)) if found else ''
        print(f'\n== {page}')
        if not body.startswith('DONE'):
            print('   no result (the page did not finish)'); total_fail += 1
            continue
        for line in body.splitlines()[1:]:
            print('   ' + line)
        total_fail += sum(1 for line in body.splitlines() if line.startswith('FAIL'))
    server.shutdown()
    print(f'\n{"ALL PASSED" if total_fail == 0 else str(total_fail) + " FAILED"}')
    sys.exit(1 if total_fail else 0)


if __name__ == '__main__':
    main()

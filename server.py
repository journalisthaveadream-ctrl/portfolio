#!/usr/bin/env python3
"""Static file server with proper video MIME types and Range request support."""
import http.server
import os
import sys

PORT = 3457
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

EXTRA_TYPES = {
    '.mov': 'video/quicktime',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.m4v': 'video/x-m4v',
}

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def guess_type(self, path):
        _, ext = os.path.splitext(path)
        if ext.lower() in EXTRA_TYPES:
            return EXTRA_TYPES[ext.lower()]
        return super().guess_type(path)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Accept-Ranges', 'bytes')
        # Only disable cache for code files, not media
        path = getattr(self, 'path', '')
        if path.endswith(('.html', '.js', '.css')):
            self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass  # silent

if __name__ == '__main__':
    os.chdir(DIRECTORY)
    with http.server.HTTPServer(('', PORT), Handler) as httpd:
        print(f'Serving at http://localhost:{PORT}')
        httpd.serve_forever()

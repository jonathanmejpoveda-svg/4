"""Serve the standalone game at / for the workspace live preview."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class GameHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path in ("/", "/index.html"):
            path = "/DEADBEAT_DISCO_4.html"
        return super().translate_path(path)


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", 8080), GameHandler).serve_forever()

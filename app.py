"""SafeCircle: a privacy-first, local women’s safety planning demo."""

from flask import Flask, jsonify, render_template

app = Flask(__name__)


@app.get("/")
def dashboard():
    """Render the single-page safety dashboard."""
    return render_template("index.html")


@app.get("/health")
def health():
    """Small local health check for setup troubleshooting."""
    return jsonify(status="ok", app="SafeCircle demo")


@app.get("/favicon.ico")
def favicon():
    """Serve the small SVG brand icon for browsers using the default icon path."""
    return app.send_static_file("favicon.svg")


if __name__ == "__main__":
    # Keep the development server on this computer by default.
    app.run(host="127.0.0.1", port=5000, debug=True)

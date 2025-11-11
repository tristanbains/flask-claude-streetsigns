"""
Minimal Flask Application Entry Point
"""
from flask import Flask, render_template
from python.utils.config import load_config_from_yaml
from python.utils.jinja_helpers import register_jinja_helpers

# Initialize Flask app
app = Flask(__name__)

# Load configuration from YAML
config = load_config_from_yaml('config.yaml')
app.config.update(config)

# Register Jinja2 helpers
register_jinja_helpers(app)

# Routes
@app.route('/')
def index():
    """Homepage route."""
    return render_template('index.html')


if __name__ == '__main__':
    app.run(
        debug=app.config.get('DEBUG', True),
        host=app.config.get('HOST', '127.0.0.1'),
        port=app.config.get('PORT', 5000)
    )

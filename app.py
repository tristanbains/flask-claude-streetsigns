"""
Minimal Flask Application Entry Point
"""
from flask import Flask, render_template, jsonify
from python.utils.config import load_config_from_yaml
from python.utils.jinja_helpers import register_jinja_helpers
from python.utils.data_loader import load_city_styles, load_svg_templates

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


@app.route('/api/city-styles')
def api_city_styles():
    """API endpoint to serve city style definitions."""
    try:
        city_styles = load_city_styles()
        return jsonify(city_styles)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/svg-templates')
def api_svg_templates():
    """API endpoint to serve SVG template definitions."""
    try:
        svg_templates = load_svg_templates()
        return jsonify(svg_templates)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(
        debug=app.config.get('DEBUG', True),
        host=app.config.get('HOST', '127.0.0.1'),
        port=app.config.get('PORT', 5000)
    )

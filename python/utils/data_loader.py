"""
Data loading utilities for street sign generator.

Provides functions to load and parse JSON data files containing
city style definitions and SVG templates.
"""

import json
import os
from typing import Dict, Any


def load_city_styles() -> Dict[str, Any]:
    """
    Load city style definitions from data/city_styles.json.

    Returns:
        Dictionary with city IDs as keys and style definitions as values.

    Raises:
        FileNotFoundError: If city_styles.json doesn't exist
        json.JSONDecodeError: If the JSON file is malformed
    """
    data_path = os.path.join('data', 'city_styles.json')

    try:
        with open(data_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        raise FileNotFoundError(f"City styles data file not found at {data_path}")
    except json.JSONDecodeError as e:
        raise json.JSONDecodeError(f"Invalid JSON in city styles file: {e.msg}", e.doc, e.pos)


def load_svg_templates() -> Dict[str, Any]:
    """
    Load SVG template definitions from data/svg_templates.json.

    Returns:
        Dictionary with city IDs as keys and template definitions as values.

    Raises:
        FileNotFoundError: If svg_templates.json doesn't exist
        json.JSONDecodeError: If the JSON file is malformed
    """
    data_path = os.path.join('data', 'svg_templates.json')

    try:
        with open(data_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        raise FileNotFoundError(f"SVG templates data file not found at {data_path}")
    except json.JSONDecodeError as e:
        raise json.JSONDecodeError(f"Invalid JSON in SVG templates file: {e.msg}", e.doc, e.pos)

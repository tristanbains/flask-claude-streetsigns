"""
Jinja2 helper functions and filters.
"""
from flask import request


def get_id(block_name, context=None, loop_index=None):
    """
    Generate a unique ID for HTML elements following a hierarchical pattern.

    Creates IDs in the format: [page]--[block_name]--[context/loop_index]

    Note: This simplified version uses 'page' as the prefix. To use actual
    template names, set request.template_name in your route handlers or
    implement a before_request handler to extract the template name.

    Args:
        block_name (str): The name of the block/element.
        context (str, optional): Additional context identifier.
        loop_index (int, optional): Loop iteration number for repeated elements.

    Returns:
        str: A unique, hierarchical ID string.

    Examples:
        {{ get_id('header', 'nav') }} -> 'page--header--nav'
        {{ get_id('item', loop_index=loop.index) }} -> 'page--item--1'

        With request.template_name = 'dashboard':
        {{ get_id('header', 'nav') }} -> 'dashboard--header--nav'
    """
    # Get template name from request context (defaults to 'page')
    template_name = getattr(request, 'template_name', 'page')

    # Build the ID parts
    parts = [template_name, block_name]

    if context:
        parts.append(str(context))
    elif loop_index is not None:
        parts.append(str(loop_index))

    return '--'.join(parts)


def register_jinja_helpers(app):
    """
    Register all Jinja2 helper functions with the Flask app.

    Args:
        app: Flask application instance.
    """
    app.jinja_env.globals.update({
        'get_id': get_id,
    })

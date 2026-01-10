#!/usr/bin/env python3
"""
Extract Design Tokens from Figma API
"""

import json
import urllib.request
import urllib.error
import sys
import os

FIGMA_TOKEN = os.environ.get('FIGMA_ACCESS_TOKEN')
FILE_KEY = '9jeg4GspmX2uwoXgv2VBR0'
NODE_ID = '1025-6463'

if not FIGMA_TOKEN:
    print('Error: FIGMA_ACCESS_TOKEN environment variable is required', file=sys.stderr)
    print('Set it with: export FIGMA_ACCESS_TOKEN=your_token_here', file=sys.stderr)
    sys.exit(1)

def rgb_to_hex(r, g, b, a=1.0):
    """Convert RGB(A) to hex color"""
    if a < 1.0:
        return f"rgba({int(r * 255)}, {int(g * 255)}, {int(b * 255)}, {a:.2f})"
    return f"#{int(r * 255):02x}{int(g * 255):02x}{int(b * 255):02x}"

def make_figma_request(endpoint):
    """Make a request to the Figma API"""
    url = f"https://api.figma.com{endpoint}"

    req = urllib.request.Request(url)
    req.add_header('X-Figma-Token', FIGMA_TOKEN)

    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            return json.loads(response.read().decode())
    except urllib.error.HTTPError as e:
        print(f"HTTP Error {e.code}: {e.reason}")
        print(f"Response: {e.read().decode()}")
        raise
    except urllib.error.URLError as e:
        print(f"URL Error: {e.reason}")
        raise
    except Exception as e:
        print(f"Error: {e}")
        raise

def extract_tokens():
    """Extract design tokens from Figma file"""
    print("Fetching Figma file data...")

    try:
        # Fetch file data
        file_data = make_figma_request(f"/v1/files/{FILE_KEY}")
        print("✓ File data fetched successfully")

        # Save raw file data
        with open('figma-file-data.json', 'w') as f:
            json.dump(file_data, f, indent=2)
        print("✓ Saved figma-file-data.json")

        # Fetch styles
        print("\nFetching Figma styles...")
        styles_data = make_figma_request(f"/v1/files/{FILE_KEY}/styles")
        print("✓ Styles data fetched successfully")

        # Save styles data
        with open('figma-styles-data.json', 'w') as f:
            json.dump(styles_data, f, indent=2)
        print("✓ Saved figma-styles-data.json")

        # Extract styles by type
        color_styles = {}
        text_styles = {}
        effect_styles = {}

        if 'meta' in styles_data and 'styles' in styles_data['meta']:
            for style in styles_data['meta']['styles']:
                if style['style_type'] == 'FILL':
                    color_styles[style['node_id']] = style
                elif style['style_type'] == 'TEXT':
                    text_styles[style['node_id']] = style
                elif style['style_type'] == 'EFFECT':
                    effect_styles[style['node_id']] = style

        print(f"\nFound {len(color_styles)} color styles")
        print(f"Found {len(text_styles)} text styles")
        print(f"Found {len(effect_styles)} effect styles")

        # Get detailed information about each style
        tokens = {
            'colors': {},
            'typography': {
                'fontFamilies': {},
                'fontSizes': {},
                'fontWeights': {},
                'lineHeights': {},
                'letterSpacing': {}
            },
            'spacing': {},
            'borderRadius': {},
            'shadows': {},
            'metadata': {
                'source': f"https://www.figma.com/design/{FILE_KEY}/Dialect-Design-System",
                'nodeId': NODE_ID,
                'extractedAt': '',
                'name': file_data.get('name', 'Dialect Design System')
            }
        }

        def traverse_node(node, path=''):
            """Recursively traverse Figma nodes to extract tokens"""
            if not node:
                return

            node_name = node.get('name', '')

            # Extract fills (colors)
            if 'fills' in node and isinstance(node['fills'], list):
                for fill in node['fills']:
                    if fill.get('type') == 'SOLID' and 'color' in fill:
                        color = fill['color']
                        opacity = fill.get('opacity', 1.0)
                        hex_color = rgb_to_hex(
                            color.get('r', 0),
                            color.get('g', 0),
                            color.get('b', 0),
                            opacity
                        )

                        # Parse structured color names like "Primary/500"
                        if '/' in node_name:
                            parts = node_name.split('/')
                            category = parts[0].strip().lower()
                            value = parts[-1].strip().lower()

                            if category not in tokens['colors']:
                                tokens['colors'][category] = {}
                            tokens['colors'][category][value] = hex_color

            # Extract text styles
            if node.get('type') == 'TEXT' and 'style' in node:
                style = node['style']

                if 'fontFamily' in style:
                    family_key = style['fontFamily'].lower().replace(' ', '-')
                    tokens['typography']['fontFamilies'][family_key] = style['fontFamily']

                if 'fontSize' in style:
                    size_px = style['fontSize']
                    size_rem = size_px / 16
                    tokens['typography']['fontSizes'][f'{int(size_px)}px'] = f'{size_rem}rem'

                if 'fontWeight' in style:
                    weight = style['fontWeight']
                    weight_map = {
                        100: 'thin', 200: 'extralight', 300: 'light',
                        400: 'normal', 500: 'medium', 600: 'semibold',
                        700: 'bold', 800: 'extrabold', 900: 'black'
                    }
                    if weight in weight_map:
                        tokens['typography']['fontWeights'][weight_map[weight]] = weight

                if 'lineHeightPx' in style and 'fontSize' in style:
                    ratio = style['lineHeightPx'] / style['fontSize']
                    tokens['typography']['lineHeights'][f'{ratio:.3f}'] = ratio

                if 'letterSpacing' in style:
                    spacing = style['letterSpacing']
                    tokens['typography']['letterSpacing'][f'{spacing}px'] = f'{spacing}px'

            # Extract corner radius
            if 'cornerRadius' in node:
                radius = node['cornerRadius']
                tokens['borderRadius'][f'{int(radius)}px'] = f'{radius}px'

            # Extract effects (shadows)
            if 'effects' in node and isinstance(node['effects'], list):
                for effect in node['effects']:
                    if effect.get('type') in ['DROP_SHADOW', 'INNER_SHADOW']:
                        offset = effect.get('offset', {})
                        radius = effect.get('radius', 0)
                        color = effect.get('color', {})

                        shadow_color = rgb_to_hex(
                            color.get('r', 0),
                            color.get('g', 0),
                            color.get('b', 0),
                            color.get('a', 1.0)
                        )

                        x = offset.get('x', 0)
                        y = offset.get('y', 0)

                        shadow_value = f"{x}px {y}px {radius}px {shadow_color}"
                        if effect.get('type') == 'INNER_SHADOW':
                            shadow_value = f"inset {shadow_value}"

                        shadow_name = node_name.lower().replace(' ', '-') if node_name else 'shadow'
                        tokens['shadows'][shadow_name] = shadow_value

            # Extract spacing from padding/margin
            if 'paddingLeft' in node:
                padding = node['paddingLeft']
                tokens['spacing'][f'{int(padding)}px'] = f'{padding}px'

            # Recursively process children
            if 'children' in node:
                for child in node['children']:
                    traverse_node(child, f"{path}/{node_name}" if node_name else path)

        # Start traversal
        print("\nTraversing Figma document tree...")
        traverse_node(file_data.get('document', {}))

        # Save extracted tokens
        with open('extracted-tokens-raw.json', 'w') as f:
            json.dump(tokens, f, indent=2)
        print("\n✓ Extracted tokens saved to extracted-tokens-raw.json")

        return tokens

    except Exception as e:
        print(f"\n✗ Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

if __name__ == '__main__':
    tokens = extract_tokens()
    print("\n✓ Token extraction complete!")

# Figma Design Token Extraction Guide

This guide explains how to extract design tokens from the Dialect Design System Figma file.

## Prerequisites

You need a Figma Personal Access Token to access the Figma API.

### Getting a Figma Access Token

1. Go to your Figma account settings: https://www.figma.com/settings
2. Scroll down to "Personal Access Tokens"
3. Click "Generate new token"
4. Give it a name (e.g., "Design Token Extraction")
5. Copy the generated token immediately (you won't be able to see it again)
6. Store it securely

## Method 1: Automated Extraction (Recommended)

### Using Node.js Script

```bash
# Set the Figma API token as an environment variable
export FIGMA_ACCESS_TOKEN="your_figma_token_here"

# Run the extraction script
npm run extract-tokens
```

### Using Python Script

```bash
# Run the Python extraction script
npm run extract-tokens-py
# or directly
python3 extract_figma_tokens.py
```

### What the Scripts Do

The extraction scripts will:
1. Connect to the Figma API using your access token
2. Fetch the complete file data for the Dialect Design System
3. Fetch all style definitions (colors, text styles, effects)
4. Traverse the entire document tree to extract:
   - Color tokens from fill styles
   - Typography tokens from text styles
   - Spacing values from padding/margins
   - Border radius values from corner radius properties
   - Shadow effects from effect styles
5. Save the raw data to JSON files:
   - `figma-file-data.json` - Complete file structure
   - `figma-styles-data.json` - All style definitions
   - `extracted-tokens-raw.json` - Extracted and organized tokens

### After Extraction

Once the scripts successfully extract the tokens, the raw data will need to be:
1. Cleaned and organized
2. Converted to the proper format for `design-system-rules.json`
3. Converted to TypeScript format for `styles/design-tokens.ts`
4. Validated for completeness and accuracy

## Method 2: Using Figma Plugins

If the API scripts don't work due to network restrictions, you can use Figma plugins:

### Option A: Design Tokens Plugin

1. Open the Figma file: https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-Design-System?node-id=1025-6463
2. Install the "Design Tokens" plugin from the Figma Community
3. Run the plugin and select "Export Tokens"
4. Choose JSON format
5. Save the exported file as `figma-tokens-export.json`
6. Run the conversion script (to be created) to transform to project format

### Option B: Tokens Studio for Figma

1. Open the Figma file
2. Install "Tokens Studio for Figma" plugin
3. The plugin will automatically detect tokens
4. Export as JSON
5. Import into the project structure

### Option C: Manual Extraction

1. Open the Figma file
2. Navigate to the Design panel (right sidebar)
3. Document the following:

#### Colors
- Go to "Local styles" > "Colors"
- Note each color name and hex value
- Organize by category (Primary, Secondary, Neutral, etc.)

#### Typography
- Go to "Local styles" > "Text"
- For each text style, note:
  - Font family
  - Font size
  - Font weight
  - Line height
  - Letter spacing

#### Effects (Shadows)
- Go to "Local styles" > "Effects"
- For each shadow, note:
  - Shadow offset (x, y)
  - Blur radius
  - Spread radius (if any)
  - Color and opacity

#### Layout Grid & Spacing
- Check any frames with auto-layout
- Note spacing values used consistently
- Document the spacing scale

## Method 3: Figma REST API (Direct)

If you have a working network connection outside this environment:

```bash
# Fetch file data
curl -H "X-Figma-Token: your_figma_token_here" \
  "https://api.figma.com/v1/files/9jeg4GspmX2uwoXgv2VBR0" \
  -o figma-file-data.json

# Fetch styles
curl -H "X-Figma-Token: your_figma_token_here" \
  "https://api.figma.com/v1/files/9jeg4GspmX2uwoXgv2VBR0/styles" \
  -o figma-styles-data.json

# Fetch specific node
curl -H "X-Figma-Token: your_figma_token_here" \
  "https://api.figma.com/v1/files/9jeg4GspmX2uwoXgv2VBR0/nodes?ids=1025:6463" \
  -o figma-node-data.json
```

## Figma File Information

- **File Key**: `9jeg4GspmX2uwoXgv2VBR0`
- **File URL**: https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-Design-System
- **Target Node ID**: `1025-6463`
- **Design System Name**: Dialect Design System
- **Community File**: https://www.figma.com/community/file/882742539563822709/

## Token Structure

The extracted tokens should follow this structure:

### Colors
```json
{
  "colors": {
    "primary": {
      "50": "#...",
      "100": "#...",
      ...
      "900": "#..."
    },
    "secondary": { ... },
    "neutral": { ... },
    "success": { ... },
    "warning": { ... },
    "error": { ... },
    "info": { ... }
  }
}
```

### Typography
```json
{
  "typography": {
    "fontFamilies": {
      "sans": "Font stack...",
      "serif": "Font stack...",
      "mono": "Font stack..."
    },
    "fontSizes": {
      "xs": "0.75rem",
      ...
    },
    "fontWeights": {
      "thin": 100,
      ...
    },
    "lineHeights": { ... },
    "letterSpacing": { ... }
  }
}
```

## Troubleshooting

### Network Issues
If you encounter network errors like `ECONNREFUSED`, `EAI_AGAIN`, or `403 Forbidden`:
- The environment may be behind a proxy
- Try running the scripts on your local machine
- Use the Figma plugin method instead

### Authentication Errors
If you get 401 or 403 errors:
- Verify the Figma token is valid
- Check if the token has the correct permissions
- Ensure the file is accessible with this token

### Missing Tokens
If some tokens aren't extracted:
- Check the specific node ID (1025-6463)
- Try extracting from the root document
- Manually inspect the Figma file for those tokens

## Next Steps

After successful extraction:
1. Review `extracted-tokens-raw.json` for completeness
2. Run the transformation script to update project files
3. Validate the tokens in the style guide
4. Commit and push the changes

## Scripts in This Project

- `extract-figma-tokens.js` - Node.js extraction script
- `extract_figma_tokens.py` - Python extraction script
- `npm run extract-tokens` - Run Node.js extraction
- `npm run extract-tokens-py` - Run Python extraction

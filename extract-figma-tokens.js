#!/usr/bin/env node

/**
 * Extract Design Tokens from Figma
 * This script fetches design tokens from a Figma file and exports them
 */

const https = require('https');
const fs = require('fs');

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = '9jeg4GspmX2uwoXgv2VBR0';
const NODE_ID = '1025-6463';

if (!FIGMA_TOKEN) {
  console.error('Error: FIGMA_ACCESS_TOKEN environment variable is required');
  console.error('Set it with: export FIGMA_ACCESS_TOKEN=your_token_here');
  process.exit(1);
}

function rgbToHex(r, g, b, a = 1) {
  const toHex = (val) => {
    const hex = Math.round(val * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  if (a < 1) {
    return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
  }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.figma.com',
      path: path,
      method: 'GET',
      headers: {
        'X-Figma-Token': FIGMA_TOKEN
      }
    };

    https.get(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`API request failed with status ${res.statusCode}: ${data}`));
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function extractTokens() {
  try {
    console.log('Fetching Figma file...');

    // Fetch file data
    const fileData = await makeRequest(`/v1/files/${FILE_KEY}`);
    console.log('✓ File fetched successfully');

    // Fetch styles
    const stylesData = await makeRequest(`/v1/files/${FILE_KEY}/styles`);
    console.log('✓ Styles fetched successfully');

    const tokens = {
      colors: {},
      typography: {
        fontFamilies: {},
        fontSizes: {},
        fontWeights: {},
        lineHeights: {},
        letterSpacing: {}
      },
      spacing: {},
      borderRadius: {},
      shadows: {},
      effects: {},
      metadata: {
        source: `https://www.figma.com/design/${FILE_KEY}/Dialect-Design-System`,
        nodeId: NODE_ID,
        extractedAt: new Date().toISOString(),
        name: fileData.name || 'Dialect Design System'
      }
    };

    // Extract color styles
    const colorStyles = {};
    const textStyles = {};
    const effectStyles = {};

    if (stylesData.meta && stylesData.meta.styles) {
      for (const style of stylesData.meta.styles) {
        if (style.style_type === 'FILL') {
          colorStyles[style.node_id] = style;
        } else if (style.style_type === 'TEXT') {
          textStyles[style.node_id] = style;
        } else if (style.style_type === 'EFFECT') {
          effectStyles[style.node_id] = style;
        }
      }
    }

    console.log(`Found ${Object.keys(colorStyles).length} color styles`);
    console.log(`Found ${Object.keys(textStyles).length} text styles`);
    console.log(`Found ${Object.keys(effectStyles).length} effect styles`);

    // Traverse the document to extract token values
    function traverseNode(node, depth = 0) {
      if (!node) return;

      // Extract fills (colors)
      if (node.fills && Array.isArray(node.fills)) {
        node.fills.forEach(fill => {
          if (fill.type === 'SOLID' && fill.color) {
            const hex = rgbToHex(fill.color.r, fill.color.g, fill.color.b, fill.opacity || 1);
            if (node.name && node.name.includes('/')) {
              const parts = node.name.split('/').map(p => p.trim().toLowerCase().replace(/\s+/g, '-'));
              let current = tokens.colors;
              for (let i = 0; i < parts.length - 1; i++) {
                if (!current[parts[i]]) current[parts[i]] = {};
                current = current[parts[i]];
              }
              current[parts[parts.length - 1]] = hex;
            }
          }
        });
      }

      // Extract text styles
      if (node.style && textStyles[node.style.styleId]) {
        const style = textStyles[node.style.styleId];
        // Store text style information
      }

      // Extract typography from text nodes
      if (node.type === 'TEXT' && node.style) {
        if (node.style.fontFamily) {
          const key = node.style.fontFamily.toLowerCase().replace(/\s+/g, '-');
          tokens.typography.fontFamilies[key] = node.style.fontFamily;
        }
        if (node.style.fontSize) {
          const key = `size-${node.style.fontSize}`;
          tokens.typography.fontSizes[key] = `${node.style.fontSize}px`;
        }
        if (node.style.fontWeight) {
          const weightMap = {
            100: 'thin', 200: 'extralight', 300: 'light',
            400: 'normal', 500: 'medium', 600: 'semibold',
            700: 'bold', 800: 'extrabold', 900: 'black'
          };
          const weightName = weightMap[node.style.fontWeight];
          if (weightName) {
            tokens.typography.fontWeights[weightName] = node.style.fontWeight;
          }
        }
        if (node.style.lineHeightPx) {
          const ratio = node.style.lineHeightPx / node.style.fontSize;
          tokens.typography.lineHeights[`ratio-${ratio.toFixed(2)}`] = ratio;
        }
        if (node.style.letterSpacing) {
          tokens.typography.letterSpacing[`spacing-${node.style.letterSpacing}`] = `${node.style.letterSpacing}px`;
        }
      }

      // Extract corner radius
      if (node.cornerRadius !== undefined) {
        const key = `radius-${node.cornerRadius}`;
        tokens.borderRadius[key] = `${node.cornerRadius}px`;
      }

      // Extract effects (shadows)
      if (node.effects && Array.isArray(node.effects)) {
        node.effects.forEach((effect, idx) => {
          if (effect.type === 'DROP_SHADOW' || effect.type === 'INNER_SHADOW') {
            const { offset, radius, color } = effect;
            if (offset && color) {
              const shadowColor = rgbToHex(color.r, color.g, color.b, color.a);
              const shadowValue = `${offset.x}px ${offset.y}px ${radius || 0}px ${shadowColor}`;
              const key = node.name ? node.name.toLowerCase().replace(/\s+/g, '-') : `shadow-${idx}`;
              tokens.shadows[key] = effect.type === 'INNER_SHADOW' ? `inset ${shadowValue}` : shadowValue;
            }
          }
        });
      }

      // Recursively traverse children
      if (node.children) {
        node.children.forEach(child => traverseNode(child, depth + 1));
      }
    }

    // Start traversal from the document
    traverseNode(fileData.document);

    // Write extracted tokens to file
    fs.writeFileSync('extracted-tokens-raw.json', JSON.stringify(tokens, null, 2));
    console.log('✓ Raw tokens extracted to extracted-tokens-raw.json');

    // Also save the full file data for inspection
    fs.writeFileSync('figma-file-data.json', JSON.stringify(fileData, null, 2));
    console.log('✓ Full file data saved to figma-file-data.json');

    fs.writeFileSync('figma-styles-data.json', JSON.stringify(stylesData, null, 2));
    console.log('✓ Styles data saved to figma-styles-data.json');

    return tokens;
  } catch (error) {
    console.error('Error extracting tokens:', error.message);
    throw error;
  }
}

// Run the extraction
extractTokens()
  .then(() => {
    console.log('\n✓ Token extraction complete!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Token extraction failed:', error);
    process.exit(1);
  });

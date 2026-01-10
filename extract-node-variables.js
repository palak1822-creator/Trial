#!/usr/bin/env node

/**
 * Extract Variables and Styles from Specific Figma Node
 * Targets node-id: 1226-1177 (Design Tokens / Variables page)
 */

const https = require('https');
const fs = require('fs');

const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = '9jeg4GspmX2uwoXgv2VBR0';
const NODE_ID = '1226-1177'; // Target node from user
const NODE_ID_ENCODED = NODE_ID.replace(':', '%3A');

if (!FIGMA_TOKEN) {
  console.error('Error: FIGMA_ACCESS_TOKEN environment variable is required');
  console.error('Set it with: export FIGMA_ACCESS_TOKEN=your_token_here');
  process.exit(1);
}

console.log('Extracting variables and styles from Figma...');
console.log(`File: ${FILE_KEY}`);
console.log(`Node: ${NODE_ID}\n`);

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

    console.log(`Requesting: https://api.figma.com${path}`);

    https.get(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        console.log(`Response status: ${res.statusCode}\n`);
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

function rgbToHex(r, g, b, a = 1) {
  const toHex = (val) => {
    const hex = Math.round(val * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  if (a < 1) {
    return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a.toFixed(2)})`;
  }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

async function extractVariablesAndStyles() {
  try {
    // 1. Fetch local variables (Figma Variables API)
    console.log('Step 1: Fetching local variables...');
    try {
      const variablesData = await makeRequest(`/v1/files/${FILE_KEY}/variables/local`);
      fs.writeFileSync('figma-variables.json', JSON.stringify(variablesData, null, 2));
      console.log('✓ Variables saved to figma-variables.json\n');
    } catch (error) {
      console.log(`⚠ Could not fetch variables: ${error.message}\n`);
    }

    // 2. Fetch specific node
    console.log('Step 2: Fetching specific node (1226-1177)...');
    try {
      const nodeData = await makeRequest(`/v1/files/${FILE_KEY}/nodes?ids=${NODE_ID_ENCODED}`);
      fs.writeFileSync('figma-node-1226-1177.json', JSON.stringify(nodeData, null, 2));
      console.log('✓ Node data saved to figma-node-1226-1177.json\n');

      // Extract tokens from node
      const tokens = extractTokensFromNode(nodeData);
      fs.writeFileSync('extracted-node-tokens.json', JSON.stringify(tokens, null, 2));
      console.log('✓ Extracted tokens saved to extracted-node-tokens.json\n');
    } catch (error) {
      console.log(`⚠ Could not fetch node: ${error.message}\n`);
    }

    // 3. Fetch complete file
    console.log('Step 3: Fetching complete file...');
    try {
      const fileData = await makeRequest(`/v1/files/${FILE_KEY}`);
      fs.writeFileSync('figma-file-complete.json', JSON.stringify(fileData, null, 2));
      console.log('✓ Complete file saved to figma-file-complete.json\n');

      // Find and extract design tokens page
      const designTokensNode = findNodeById(fileData.document, NODE_ID);
      if (designTokensNode) {
        console.log(`✓ Found target node: "${designTokensNode.name}"\n`);
        const tokens = extractTokensFromNode({ nodes: { [NODE_ID]: { document: designTokensNode } } });
        fs.writeFileSync('extracted-design-tokens.json', JSON.stringify(tokens, null, 2));
        console.log('✓ Design tokens extracted\n');
      }
    } catch (error) {
      console.log(`⚠ Could not fetch complete file: ${error.message}\n`);
    }

    // 4. Fetch all styles
    console.log('Step 4: Fetching all styles...');
    try {
      const stylesData = await makeRequest(`/v1/files/${FILE_KEY}/styles`);
      fs.writeFileSync('figma-all-styles.json', JSON.stringify(stylesData, null, 2));
      console.log('✓ All styles saved to figma-all-styles.json\n');

      // Organize styles by type
      const organizedStyles = organizeStyles(stylesData);
      fs.writeFileSync('organized-styles.json', JSON.stringify(organizedStyles, null, 2));
      console.log('✓ Organized styles saved to organized-styles.json\n');
    } catch (error) {
      console.log(`⚠ Could not fetch styles: ${error.message}\n`);
    }

    console.log('✓ Extraction complete!');
    console.log('\nGenerated files:');
    console.log('  - figma-variables.json (if variables exist)');
    console.log('  - figma-node-1226-1177.json');
    console.log('  - figma-file-complete.json');
    console.log('  - figma-all-styles.json');
    console.log('  - extracted-node-tokens.json');
    console.log('  - organized-styles.json');

  } catch (error) {
    console.error('\n✗ Error:', error.message);
    throw error;
  }
}

function findNodeById(node, targetId) {
  if (!node) return null;
  if (node.id === targetId) return node;

  if (node.children) {
    for (const child of node.children) {
      const found = findNodeById(child, targetId);
      if (found) return found;
    }
  }

  return null;
}

function extractTokensFromNode(nodeData) {
  const tokens = {
    colors: {},
    typography: {
      fontFamilies: new Set(),
      fontSizes: new Set(),
      fontWeights: new Set(),
      lineHeights: new Set(),
      letterSpacing: new Set()
    },
    spacing: new Set(),
    borderRadius: new Set(),
    shadows: {},
    metadata: {
      nodeId: NODE_ID,
      extractedAt: new Date().toISOString()
    }
  };

  function traverse(node) {
    if (!node) return;

    // Extract colors from fills
    if (node.fills && Array.isArray(node.fills)) {
      node.fills.forEach(fill => {
        if (fill.type === 'SOLID' && fill.color) {
          const hex = rgbToHex(fill.color.r, fill.color.g, fill.color.b, fill.opacity || 1);
          const name = node.name || 'unnamed';

          if (name.includes('/')) {
            const parts = name.split('/').map(p => p.trim());
            let current = tokens.colors;
            for (let i = 0; i < parts.length - 1; i++) {
              const key = parts[i].toLowerCase().replace(/\s+/g, '-');
              if (!current[key]) current[key] = {};
              current = current[key];
            }
            const finalKey = parts[parts.length - 1].toLowerCase().replace(/\s+/g, '-');
            current[finalKey] = hex;
          }
        }
      });
    }

    // Extract typography
    if (node.type === 'TEXT' && node.style) {
      if (node.style.fontFamily) tokens.typography.fontFamilies.add(node.style.fontFamily);
      if (node.style.fontSize) tokens.typography.fontSizes.add(node.style.fontSize);
      if (node.style.fontWeight) tokens.typography.fontWeights.add(node.style.fontWeight);
      if (node.style.lineHeightPx && node.style.fontSize) {
        tokens.typography.lineHeights.add((node.style.lineHeightPx / node.style.fontSize).toFixed(3));
      }
      if (node.style.letterSpacing) tokens.typography.letterSpacing.add(node.style.letterSpacing);
    }

    // Extract spacing
    if (node.paddingLeft !== undefined) tokens.spacing.add(node.paddingLeft);
    if (node.paddingRight !== undefined) tokens.spacing.add(node.paddingRight);
    if (node.paddingTop !== undefined) tokens.spacing.add(node.paddingTop);
    if (node.paddingBottom !== undefined) tokens.spacing.add(node.paddingBottom);
    if (node.itemSpacing !== undefined) tokens.spacing.add(node.itemSpacing);

    // Extract border radius
    if (node.cornerRadius !== undefined) tokens.borderRadius.add(node.cornerRadius);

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

    // Recurse into children
    if (node.children) {
      node.children.forEach(child => traverse(child));
    }
  }

  // Traverse all nodes in the response
  if (nodeData.nodes) {
    Object.values(nodeData.nodes).forEach(nodeWrapper => {
      if (nodeWrapper.document) {
        traverse(nodeWrapper.document);
      }
    });
  }

  // Convert Sets to Arrays
  tokens.typography.fontFamilies = Array.from(tokens.typography.fontFamilies);
  tokens.typography.fontSizes = Array.from(tokens.typography.fontSizes).sort((a, b) => a - b);
  tokens.typography.fontWeights = Array.from(tokens.typography.fontWeights).sort((a, b) => a - b);
  tokens.typography.lineHeights = Array.from(tokens.typography.lineHeights).sort((a, b) => parseFloat(a) - parseFloat(b));
  tokens.typography.letterSpacing = Array.from(tokens.typography.letterSpacing).sort((a, b) => a - b);
  tokens.spacing = Array.from(tokens.spacing).sort((a, b) => a - b);
  tokens.borderRadius = Array.from(tokens.borderRadius).sort((a, b) => a - b);

  return tokens;
}

function organizeStyles(stylesData) {
  const organized = {
    colors: [],
    text: [],
    effects: [],
    grids: []
  };

  if (stylesData.meta && stylesData.meta.styles) {
    stylesData.meta.styles.forEach(style => {
      const item = {
        id: style.node_id,
        name: style.name,
        description: style.description || '',
        key: style.key
      };

      switch (style.style_type) {
        case 'FILL':
          organized.colors.push(item);
          break;
        case 'TEXT':
          organized.text.push(item);
          break;
        case 'EFFECT':
          organized.effects.push(item);
          break;
        case 'GRID':
          organized.grids.push(item);
          break;
      }
    });
  }

  return organized;
}

// Run extraction
extractVariablesAndStyles()
  .then(() => {
    console.log('\n✓ All extraction tasks complete!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Extraction failed:', error.message);
    process.exit(1);
  });

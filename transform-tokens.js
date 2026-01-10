#!/usr/bin/env node

/**
 * Transform extracted Figma tokens into project format
 * This script takes raw extracted tokens and converts them to:
 * 1. design-system-rules.json format
 * 2. styles/design-tokens.ts TypeScript format
 */

const fs = require('fs');
const path = require('path');

function loadRawTokens() {
  const files = [
    'extracted-tokens-raw.json',
    'figma-tokens-export.json',
    'manual-tokens.json'
  ];

  for (const file of files) {
    if (fs.existsSync(file)) {
      console.log(`✓ Found ${file}`);
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  }

  console.error('✗ No token files found. Expected one of:');
  files.forEach(f => console.error(`  - ${f}`));
  process.exit(1);
}

function organizeColors(rawColors) {
  const organized = {
    primary: {},
    secondary: {},
    neutral: {},
    success: {},
    warning: {},
    error: {},
    info: {}
  };

  // Parse and organize colors by category
  for (const [key, value] of Object.entries(rawColors)) {
    const lower = key.toLowerCase();

    if (lower.includes('primary') || lower.includes('blue')) {
      const shade = extractShade(key);
      if (shade) organized.primary[shade] = value;
    } else if (lower.includes('secondary') || lower.includes('purple') || lower.includes('violet')) {
      const shade = extractShade(key);
      if (shade) organized.secondary[shade] = value;
    } else if (lower.includes('neutral') || lower.includes('gray') || lower.includes('grey')) {
      const shade = extractShade(key);
      if (shade) organized.neutral[shade] = value;
    } else if (lower.includes('success') || lower.includes('green')) {
      const shade = extractShade(key) || '500';
      organized.success[shade] = value;
    } else if (lower.includes('warning') || lower.includes('yellow') || lower.includes('amber')) {
      const shade = extractShade(key) || '500';
      organized.warning[shade] = value;
    } else if (lower.includes('error') || lower.includes('red') || lower.includes('danger')) {
      const shade = extractShade(key) || '500';
      organized.error[shade] = value;
    } else if (lower.includes('info') || lower.includes('cyan')) {
      const shade = extractShade(key) || '500';
      organized.info[shade] = value;
    }
  }

  return organized;
}

function extractShade(colorName) {
  // Extract shade numbers like 50, 100, 200, ..., 900
  const match = colorName.match(/\b(\d{2,3})\b/);
  return match ? match[1] : null;
}

function organizeTypography(rawTypography) {
  const organized = {
    fontFamilies: {},
    fontSizes: {},
    fontWeights: {},
    lineHeights: {},
    letterSpacing: {}
  };

  if (rawTypography.fontFamilies) {
    organized.fontFamilies = rawTypography.fontFamilies;
  }

  if (rawTypography.fontSizes) {
    // Convert px to rem
    for (const [key, value] of Object.entries(rawTypography.fontSizes)) {
      if (typeof value === 'string' && value.endsWith('px')) {
        const px = parseFloat(value);
        organized.fontSizes[key] = `${px / 16}rem`;
      } else {
        organized.fontSizes[key] = value;
      }
    }
  }

  if (rawTypography.fontWeights) {
    organized.fontWeights = rawTypography.fontWeights;
  }

  if (rawTypography.lineHeights) {
    organized.lineHeights = rawTypography.lineHeights;
  }

  if (rawTypography.letterSpacing) {
    organized.letterSpacing = rawTypography.letterSpacing;
  }

  return organized;
}

function generateDesignSystemRules(tokens) {
  return {
    "$schema": "https://json-schema.org/draft-07/schema#",
    "name": "Dialect Design System",
    "version": "1.0.0",
    "source": tokens.metadata?.source || "https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-Design-System",
    "nodeId": tokens.metadata?.nodeId || "1025-6463",
    "extractedAt": tokens.metadata?.extractedAt || new Date().toISOString(),
    "colors": tokens.colors || {},
    "typography": tokens.typography || {},
    "spacing": tokens.spacing || {},
    "borderRadius": tokens.borderRadius || {},
    "borderWidth": tokens.borderWidth || {},
    "shadows": tokens.shadows || {},
    "opacity": tokens.opacity || {},
    "zIndex": tokens.zIndex || {},
    "breakpoints": tokens.breakpoints || {},
    "animation": tokens.animation || {},
    "components": tokens.components || {},
    "rules": {
      "accessibility": {
        "minContrastRatio": 4.5,
        "minTouchTarget": "44px",
        "focusIndicatorRequired": true
      },
      "spacing": {
        "useMultiplesOf4": true,
        "minSpacing": "$spacing.1",
        "maxSpacing": "$spacing.64"
      },
      "typography": {
        "minFontSize": "$typography.fontSizes.xs",
        "maxFontSize": "$typography.fontSizes.9xl",
        "lineHeightMinimum": 1.2
      },
      "colors": {
        "requireSemanticNames": true,
        "avoidHardcodedValues": true,
        "useDesignTokens": true
      }
    }
  };
}

function generateTypeScriptTokens(tokens) {
  const colorEntries = Object.entries(tokens.colors || {})
    .map(([category, shades]) => {
      const shadeEntries = Object.entries(shades)
        .map(([shade, value]) => `    ${shade}: '${value}'`)
        .join(',\n');
      return `  ${category}: {\n${shadeEntries},\n  }`;
    })
    .join(',\n');

  const fontFamiliesEntries = Object.entries(tokens.typography?.fontFamilies || {})
    .map(([key, value]) => `    ${key}: "${value}"`)
    .join(',\n');

  const fontSizesEntries = Object.entries(tokens.typography?.fontSizes || {})
    .map(([key, value]) => `    ${key}: '${value}'`)
    .join(',\n');

  const fontWeightsEntries = Object.entries(tokens.typography?.fontWeights || {})
    .map(([key, value]) => `    ${key}: ${value}`)
    .join(',\n');

  const lineHeightsEntries = Object.entries(tokens.typography?.lineHeights || {})
    .map(([key, value]) => `    ${key}: ${value}`)
    .join(',\n');

  const letterSpacingEntries = Object.entries(tokens.typography?.letterSpacing || {})
    .map(([key, value]) => `    ${key}: '${value}'`)
    .join(',\n');

  const spacingEntries = Object.entries(tokens.spacing || {})
    .map(([key, value]) => `  ${key}: '${value}'`)
    .join(',\n');

  const borderRadiusEntries = Object.entries(tokens.borderRadius || {})
    .map(([key, value]) => `  ${key}: '${value}'`)
    .join(',\n');

  const shadowsEntries = Object.entries(tokens.shadows || {})
    .map(([key, value]) => `  ${key}: '${value}'`)
    .join(',\n');

  return `/**
 * Design Tokens
 * Extracted from Dialect Design System
 * Source: ${tokens.metadata?.source || 'https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-Design-System'}
 * Extracted: ${tokens.metadata?.extractedAt || new Date().toISOString()}
 */

// Color Tokens
export const colors = {
${colorEntries}
} as const;

// Typography Tokens
export const typography = {
  fontFamilies: {
${fontFamiliesEntries}
  },
  fontSizes: {
${fontSizesEntries}
  },
  fontWeights: {
${fontWeightsEntries}
  },
  lineHeights: {
${lineHeightsEntries}
  },
  letterSpacing: {
${letterSpacingEntries}
  },
} as const;

// Spacing Tokens
export const spacing = {
${spacingEntries}
} as const;

// Border Radius Tokens
export const borderRadius = {
${borderRadiusEntries}
} as const;

// Shadow Tokens
export const shadows = {
${shadowsEntries}
} as const;

// Breakpoint Tokens
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Opacity Tokens
export const opacity = {
  0: '0',
  5: '0.05',
  10: '0.1',
  20: '0.2',
  25: '0.25',
  30: '0.3',
  40: '0.4',
  50: '0.5',
  60: '0.6',
  70: '0.7',
  75: '0.75',
  80: '0.8',
  90: '0.9',
  95: '0.95',
  100: '1',
} as const;

// Z-Index Tokens
export const zIndex = {
  0: 0,
  10: 10,
  20: 20,
  30: 30,
  40: 40,
  50: 50,
  auto: 'auto',
} as const;

// Animation Tokens
export const animation = {
  duration: {
    75: '75ms',
    100: '100ms',
    150: '150ms',
    200: '200ms',
    300: '300ms',
    500: '500ms',
    700: '700ms',
    1000: '1000ms',
  },
  timingFunction: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Border Width Tokens
export const borderWidth = {
  0: '0px',
  1: '1px',
  2: '2px',
  4: '4px',
  8: '8px',
} as const;

// Export all tokens as a single object
export const tokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  breakpoints,
  opacity,
  zIndex,
  animation,
  borderWidth,
} as const;

// Type exports for TypeScript
export type Colors = typeof colors;
export type Typography = typeof typography;
export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
export type Shadows = typeof shadows;
export type Breakpoints = typeof breakpoints;
export type Opacity = typeof opacity;
export type ZIndex = typeof zIndex;
export type Animation = typeof animation;
export type BorderWidth = typeof borderWidth;
export type DesignTokens = typeof tokens;
`;
}

function main() {
  console.log('Loading raw tokens...\n');
  const rawTokens = loadRawTokens();

  console.log('\nOrganizing tokens...');
  const organizedTokens = {
    metadata: rawTokens.metadata || {},
    colors: organizeColors(rawTokens.colors || {}),
    typography: organizeTypography(rawTokens.typography || {}),
    spacing: rawTokens.spacing || {},
    borderRadius: rawTokens.borderRadius || {},
    borderWidth: rawTokens.borderWidth || {},
    shadows: rawTokens.shadows || {},
    opacity: rawTokens.opacity || {},
    zIndex: rawTokens.zIndex || {},
    breakpoints: rawTokens.breakpoints || {},
    animation: rawTokens.animation || {},
    components: rawTokens.components || {}
  };

  console.log('✓ Tokens organized\n');

  // Generate design-system-rules.json
  console.log('Generating design-system-rules.json...');
  const designSystemRules = generateDesignSystemRules(organizedTokens);
  fs.writeFileSync(
    'design-system-rules.json',
    JSON.stringify(designSystemRules, null, 2)
  );
  console.log('✓ design-system-rules.json updated\n');

  // Generate styles/design-tokens.ts
  console.log('Generating styles/design-tokens.ts...');
  const typeScriptTokens = generateTypeScriptTokens(organizedTokens);
  fs.writeFileSync(
    path.join('styles', 'design-tokens.ts'),
    typeScriptTokens
  );
  console.log('✓ styles/design-tokens.ts updated\n');

  console.log('✓ Token transformation complete!');
  console.log('\nFiles updated:');
  console.log('  - design-system-rules.json');
  console.log('  - styles/design-tokens.ts');
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error('\n✗ Error:', error.message);
    process.exit(1);
  }
}

module.exports = { organizeColors, organizeTypography, generateDesignSystemRules, generateTypeScriptTokens };

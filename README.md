# Dialect Design System

A comprehensive design system built with design tokens extracted from Figma using MCP (Model Context Protocol).

## Project Structure

```
.
├── app/
│   └── styleguide/          # Visual style guide page
│       └── page.tsx
├── styles/
│   └── design-tokens.ts     # Design tokens exported from Figma
├── design-system-rules.json # Complete design system specification
└── .config/
    └── Claude/
        └── claude_desktop_config.json  # Figma MCP configuration
```

## Design Tokens

The design system includes the following token categories:

### Colors
- **Primary Colors**: Blue palette (50-900)
- **Secondary Colors**: Purple palette (50-900)
- **Neutral Colors**: Gray palette (50-900)
- **Semantic Colors**: Success, Warning, Error, Info

### Typography
- **Font Families**: Sans, Serif, Mono
- **Font Sizes**: xs to 9xl (0.75rem to 8rem)
- **Font Weights**: thin to black (100-900)
- **Line Heights**: none to loose (1 to 2)
- **Letter Spacing**: tighter to widest

### Spacing
- Tailwind-style spacing scale (0 to 64)
- Based on 0.25rem (4px) increments

### Border Radius
- From none to full (0px to 9999px)
- Includes sm, md, lg, xl, 2xl, 3xl variants

### Shadows
- 7 shadow levels: sm, base, md, lg, xl, 2xl
- Plus inner shadow for inset effects

### Breakpoints
- Responsive design breakpoints: sm, md, lg, xl, 2xl
- Matches Tailwind CSS defaults

### Additional Tokens
- **Opacity**: 0 to 100 (0 to 1)
- **Z-Index**: Layering system (0, 10, 20, 30, 40, 50)
- **Animation**: Duration and timing functions
- **Border Width**: 0 to 8px

## Figma MCP Integration

This project uses the Figma MCP server to extract design tokens directly from Figma. The MCP configuration is located at:

```
~/.config/Claude/claude_desktop_config.json
```

### Configuration

```json
{
  "mcpServers": {
    "figma": {
      "type": "http",
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

## Viewing the Style Guide

The style guide provides a visual reference for all design tokens. To view it:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Navigate to:
   ```
   http://localhost:3000/styleguide
   ```

## Using Design Tokens

Import tokens in your components:

```typescript
import { colors, typography, spacing } from '@/styles/design-tokens';

// Use in styled components
const Button = styled.button`
  background-color: ${colors.primary[600]};
  font-family: ${typography.fontFamilies.sans};
  padding: ${spacing[3]} ${spacing[6]};
`;

// Use in inline styles
<div style={{
  color: colors.primary[500],
  fontSize: typography.fontSizes.lg
}} />
```

## Design System Source

- **Figma File**: [Dialect Design System](https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-%E2%80%93-Design-System---Component-Library--Free---Community-)
- **Node ID**: 1025-8013

## Development

This is a [Next.js](https://nextjs.org/) project bootstrapped with the App Router.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## TypeScript Support

All design tokens are fully typed with TypeScript for excellent autocomplete and type safety:

```typescript
import type { Colors, Typography, Spacing } from '@/styles/design-tokens';
```

## License

This design system is based on the Dialect Design System from Figma Community.

'use client';

import { useState } from 'react';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  breakpoints,
  opacity,
  zIndex,
  animation,
  borderWidth
} from '@/styles/design-tokens';

// Helper component for code snippets
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-lg text-xs overflow-x-auto font-mono">
        <code>{code}</code>
      </pre>
      <button
        onClick={copyToClipboard}
        className="absolute top-2 right-2 px-3 py-1 bg-neutral-700 hover:bg-neutral-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12 bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
          <h1 className="text-5xl font-bold text-neutral-900 mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Design System Style Guide
          </h1>
          <p className="text-lg text-neutral-600 mb-6">
            Dialect Design System - Complete visual reference for all design tokens
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#colors" className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium">Colors</a>
            <a href="#typography" className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium">Typography</a>
            <a href="#spacing" className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium">Spacing</a>
            <a href="#effects" className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium">Effects</a>
          </div>
        </header>

        {/* Colors Section */}
        <section id="colors" className="mb-16 scroll-mt-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">Colors</h2>
            <p className="text-neutral-600 mb-6">Complete color palette with primary, secondary, neutral, and semantic colors</p>

            <div className="space-y-10">
              {/* Primary Colors */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-neutral-800">Primary Colors</h3>
                  <span className="text-sm text-neutral-500">Blue palette</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4 mb-4">
                  {Object.entries(colors.primary).map(([key, value]) => (
                    <div key={key} className="space-y-2 group cursor-pointer" title={`Click to copy ${value}`}>
                      <div
                        className="h-24 rounded-xl shadow-lg border-2 border-neutral-200 group-hover:scale-105 transition-transform duration-200"
                        style={{ backgroundColor: value }}
                      />
                      <div className="text-center">
                        <div className="font-bold text-neutral-800 text-sm">{key}</div>
                        <div className="text-neutral-500 font-mono text-xs">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <CodeBlock code={`import { colors } from '@/styles/design-tokens';\n\nconst primaryColor = colors.primary[600]; // ${colors.primary[600]}`} />
              </div>

              {/* Secondary Colors */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-neutral-800">Secondary Colors</h3>
                  <span className="text-sm text-neutral-500">Purple/Violet palette</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4 mb-4">
                  {Object.entries(colors.secondary).map(([key, value]) => (
                    <div key={key} className="space-y-2 group cursor-pointer">
                      <div
                        className="h-24 rounded-xl shadow-lg border-2 border-neutral-200 group-hover:scale-105 transition-transform duration-200"
                        style={{ backgroundColor: value }}
                      />
                      <div className="text-center">
                        <div className="font-bold text-neutral-800 text-sm">{key}</div>
                        <div className="text-neutral-500 font-mono text-xs">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <CodeBlock code={`const secondaryColor = colors.secondary[500]; // ${colors.secondary[500]}`} />
              </div>

              {/* Neutral Colors */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-neutral-800">Neutral Colors</h3>
                  <span className="text-sm text-neutral-500">Gray scale</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4 mb-4">
                  {Object.entries(colors.neutral).map(([key, value]) => (
                    <div key={key} className="space-y-2 group cursor-pointer">
                      <div
                        className="h-24 rounded-xl shadow-lg border-2 border-neutral-300 group-hover:scale-105 transition-transform duration-200"
                        style={{ backgroundColor: value }}
                      />
                      <div className="text-center">
                        <div className="font-bold text-neutral-800 text-sm">{key}</div>
                        <div className="text-neutral-500 font-mono text-xs">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <CodeBlock code={`const textColor = colors.neutral[900]; // ${colors.neutral[900]}\nconst bgColor = colors.neutral[50]; // ${colors.neutral[50]}`} />
              </div>

              {/* Semantic Colors */}
              <div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">Semantic Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { name: 'Success', colors: colors.success, icon: '✓' },
                    { name: 'Warning', colors: colors.warning, icon: '⚠' },
                    { name: 'Error', colors: colors.error, icon: '✕' },
                    { name: 'Info', colors: colors.info, icon: 'ℹ' }
                  ].map(({ name, colors: colorSet, icon }) => (
                    <div key={name} className="bg-neutral-50 rounded-xl p-6 border border-neutral-200">
                      <h4 className="text-lg font-semibold text-neutral-800 mb-4 flex items-center gap-2">
                        <span className="text-2xl">{icon}</span> {name}
                      </h4>
                      <div className="space-y-3">
                        {Object.entries(colorSet).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-3 group cursor-pointer">
                            <div
                              className="w-20 h-14 rounded-lg shadow-md border-2 border-neutral-200 group-hover:scale-105 transition-transform"
                              style={{ backgroundColor: value }}
                            />
                            <div className="flex-1">
                              <div className="font-semibold text-neutral-800">{key}</div>
                              <div className="text-neutral-500 font-mono text-xs">{value}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section id="typography" className="mb-16 scroll-mt-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">Typography</h2>
            <p className="text-neutral-600 mb-6">Font families, sizes, weights, and spacing for consistent text styling</p>

            {/* Font Families */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Families</h3>
              <div className="space-y-6">
                {Object.entries(typography.fontFamilies).map(([key, value]) => (
                  <div key={key} className="bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-sm font-bold text-neutral-600 uppercase tracking-wide">{key}</span>
                      <span className="text-xs text-neutral-400 font-mono">{value}</span>
                    </div>
                    <div
                      className="text-4xl font-medium text-neutral-900"
                      style={{ fontFamily: value }}
                    >
                      The quick brown fox jumps over the lazy dog
                    </div>
                    <div
                      className="text-sm text-neutral-600 mt-2"
                      style={{ fontFamily: value }}
                    >
                      ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <CodeBlock code={`// Sans-serif (default)\nfontFamily: typography.fontFamilies.sans\n\n// Monospace for code\nfontFamily: typography.fontFamilies.mono`} />
              </div>
            </div>

            {/* Font Sizes */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Sizes</h3>
              <div className="space-y-4 bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                {Object.entries(typography.fontSizes).map(([key, value]) => (
                  <div key={key} className="flex items-baseline gap-6 py-2 border-b border-neutral-200 last:border-0">
                    <div className="w-20 text-sm font-bold text-neutral-600 shrink-0">{key}</div>
                    <div
                      className="flex-1 text-neutral-900"
                      style={{ fontSize: value }}
                    >
                      The quick brown fox jumps over the lazy dog
                    </div>
                    <div className="text-xs text-neutral-400 font-mono w-32 text-right shrink-0">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <CodeBlock code={`fontSize: typography.fontSizes.lg     // ${typography.fontSizes.lg}\nfontSize: typography.fontSizes['2xl'] // ${typography.fontSizes['2xl']}`} />
              </div>
            </div>

            {/* Font Weights */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Weights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(typography.fontWeights).map(([key, value]) => (
                  <div key={key} className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-sm font-semibold text-neutral-600">{key}</span>
                      <span className="text-xs text-neutral-400 font-mono">{value}</span>
                    </div>
                    <div
                      className="text-2xl text-neutral-900"
                      style={{ fontWeight: value }}
                    >
                      The quick brown fox
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <CodeBlock code={`fontWeight: typography.fontWeights.semibold // ${typography.fontWeights.semibold}`} />
              </div>
            </div>

            {/* Line Heights & Letter Spacing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">Line Heights</h3>
                <div className="space-y-4">
                  {Object.entries(typography.lineHeights).map(([key, value]) => (
                    <div key={key} className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                      <div className="text-sm font-semibold text-neutral-600 mb-2">
                        {key} ({value})
                      </div>
                      <div
                        className="text-sm text-neutral-700"
                        style={{ lineHeight: value }}
                      >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">Letter Spacing</h3>
                <div className="space-y-4">
                  {Object.entries(typography.letterSpacing).map(([key, value]) => (
                    <div key={key} className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                      <div className="text-sm font-semibold text-neutral-600 mb-2">
                        {key} ({value})
                      </div>
                      <div
                        className="text-base text-neutral-900"
                        style={{ letterSpacing: value }}
                      >
                        LETTER SPACING EXAMPLE
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spacing Section */}
        <section id="spacing" className="mb-16 scroll-mt-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">Spacing Scale</h2>
            <p className="text-neutral-600 mb-6">Consistent spacing using Tailwind conventions (based on 4px/0.25rem increments)</p>
            <div className="space-y-3">
              {Object.entries(spacing).map(([key, value]) => (
                <div key={key} className="flex items-center gap-6">
                  <div className="w-16 text-sm font-bold text-neutral-600">{key}</div>
                  <div className="flex-1 bg-neutral-100 h-12 rounded-lg overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-full flex items-center justify-center text-white font-semibold text-sm shadow-inner"
                      style={{ width: value }}
                    >
                      {parseInt(value) >= 16 && value}
                    </div>
                  </div>
                  <div className="text-xs text-neutral-500 font-mono w-28 text-right">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <CodeBlock code={`// Padding example\npadding: spacing[4]  // ${spacing[4]}\n\n// Margin example\nmargin: spacing[8]   // ${spacing[8]}`} />
            </div>
          </div>
        </section>

        {/* Effects Section */}
        <section id="effects" className="mb-16 scroll-mt-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Visual Effects</h2>

            {/* Border Radius */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Border Radius</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {Object.entries(borderRadius).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="flex items-center justify-center h-32 mb-3">
                      <div
                        className="w-24 h-24 bg-gradient-to-br from-primary-400 to-secondary-500 shadow-lg"
                        style={{ borderRadius: value }}
                      />
                    </div>
                    <div className="font-semibold text-neutral-800">{key}</div>
                    <div className="text-xs text-neutral-500 font-mono">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shadows */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Shadows</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {Object.entries(shadows).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="flex items-center justify-center h-40 mb-3 bg-neutral-50 rounded-xl">
                      <div
                        className="w-32 h-28 bg-white rounded-lg flex items-center justify-center text-sm font-medium text-neutral-600"
                        style={{ boxShadow: value }}
                      >
                        {key}
                      </div>
                    </div>
                    <div className="text-xs text-neutral-500 font-mono break-all px-2">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Border Width */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Border Width</h3>
              <div className="space-y-4 bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                {Object.entries(borderWidth).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-6">
                    <div className="w-16 text-sm font-bold text-neutral-600">{key}</div>
                    <div className="flex-1">
                      <div
                        className="w-full h-16 border-neutral-900 rounded-lg bg-white"
                        style={{ borderWidth: value, borderStyle: 'solid' }}
                      />
                    </div>
                    <div className="text-xs text-neutral-500 font-mono w-16">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Opacity */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Opacity</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-11 gap-3">
                {Object.entries(opacity).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="relative h-24 bg-neutral-200 rounded-lg overflow-hidden mb-2 shadow-inner">
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-bold text-xs"
                        style={{ opacity: value }}
                      >
                        {key}
                      </div>
                    </div>
                    <div className="text-xs text-neutral-500 font-mono">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Breakpoints & Layout */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Layout</h2>

            {/* Breakpoints */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Responsive Breakpoints</h3>
              <div className="space-y-4">
                {Object.entries(breakpoints).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-6 bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                    <div className="w-20 text-lg font-bold text-neutral-700">{key}</div>
                    <div className="flex-1">
                      <div className="h-8 bg-gradient-to-r from-primary-400 to-primary-600 rounded-lg shadow-inner" style={{ maxWidth: '100%', width: value }}></div>
                    </div>
                    <div className="text-sm text-neutral-500 font-mono w-32 text-right">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <CodeBlock code={`// Media query example\n@media (min-width: ${breakpoints.md}) {\n  // Tablet and up styles\n}`} />
              </div>
            </div>

            {/* Z-Index */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Z-Index Layers</h3>
              <div className="relative h-64 bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200">
                {Object.entries(zIndex).filter(([key]) => key !== 'auto').map(([key, value], idx) => (
                  <div
                    key={key}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      zIndex: value as number,
                      transform: `translate(${idx * 20}px, ${idx * 20}px)`,
                      width: `calc(100% - ${idx * 40}px)`,
                      height: `calc(100% - ${idx * 40}px)`
                    }}
                  >
                    <div className="w-full h-full bg-white border-2 border-primary-500 rounded-lg shadow-xl flex items-center justify-center">
                      <span className="text-lg font-bold text-primary-700">z-{key} ({value})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Animation Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Animation</h2>

            {/* Duration */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Duration</h3>
              <div className="space-y-4 bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                {Object.entries(animation.duration).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-6">
                    <div className="w-24 text-sm font-bold text-neutral-600">{key}</div>
                    <div className="text-xs text-neutral-500 font-mono w-24">{value}</div>
                    <button
                      className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-md font-medium"
                      style={{ transition: `all ${value} ease` }}
                    >
                      Hover to test
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Timing Functions */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Timing Functions</h3>
              <div className="space-y-4 bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                {Object.entries(animation.timingFunction).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-6">
                    <div className="w-32 text-sm font-bold text-neutral-600">{key}</div>
                    <div className="text-xs text-neutral-500 font-mono flex-1">{value}</div>
                    <button
                      className="px-6 py-3 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-lg hover:from-secondary-600 hover:to-secondary-700 shadow-md font-medium"
                      style={{ transition: `all 400ms ${value}` }}
                    >
                      Hover to test
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200 text-center">
          <p className="text-neutral-600 mb-4">
            Design tokens extracted from Dialect Design System
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <a
              href="https://www.figma.com/design/9jeg4GspmX2uwoXgv2VBR0/Dialect-Design-System"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View in Figma →
            </a>
            <span className="text-neutral-300">|</span>
            <a href="/" className="text-primary-600 hover:text-primary-700 font-medium">
              ← Back to Home
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

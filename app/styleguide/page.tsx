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

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl font-bold text-neutral-900 mb-4">
            Design System Style Guide
          </h1>
          <p className="text-lg text-neutral-600">
            Dialect Design System - Complete visual reference for all design tokens
          </p>
        </header>

        {/* Colors Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Colors</h2>

          <div className="space-y-8">
            {/* Primary Colors */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Primary</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4">
                {Object.entries(colors.primary).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div
                      className="h-20 rounded-lg shadow-md border border-neutral-200"
                      style={{ backgroundColor: value }}
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-neutral-700">{key}</div>
                      <div className="text-neutral-500 font-mono">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Colors */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Secondary</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4">
                {Object.entries(colors.secondary).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div
                      className="h-20 rounded-lg shadow-md border border-neutral-200"
                      style={{ backgroundColor: value }}
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-neutral-700">{key}</div>
                      <div className="text-neutral-500 font-mono">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Neutral Colors */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Neutral</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4">
                {Object.entries(colors.neutral).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div
                      className="h-20 rounded-lg shadow-md border border-neutral-200"
                      style={{ backgroundColor: value }}
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-neutral-700">{key}</div>
                      <div className="text-neutral-500 font-mono">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Semantic Colors */}
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">Semantic Colors</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Success */}
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Success</h4>
                  <div className="space-y-2">
                    {Object.entries(colors.success).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-3">
                        <div
                          className="w-16 h-12 rounded border border-neutral-200 shadow-sm"
                          style={{ backgroundColor: value }}
                        />
                        <div className="text-xs">
                          <div className="font-semibold">{key}</div>
                          <div className="text-neutral-500 font-mono">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Warning */}
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Warning</h4>
                  <div className="space-y-2">
                    {Object.entries(colors.warning).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-3">
                        <div
                          className="w-16 h-12 rounded border border-neutral-200 shadow-sm"
                          style={{ backgroundColor: value }}
                        />
                        <div className="text-xs">
                          <div className="font-semibold">{key}</div>
                          <div className="text-neutral-500 font-mono">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Error */}
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Error</h4>
                  <div className="space-y-2">
                    {Object.entries(colors.error).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-3">
                        <div
                          className="w-16 h-12 rounded border border-neutral-200 shadow-sm"
                          style={{ backgroundColor: value }}
                        />
                        <div className="text-xs">
                          <div className="font-semibold">{key}</div>
                          <div className="text-neutral-500 font-mono">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-sm font-semibold text-neutral-700 mb-3">Info</h4>
                  <div className="space-y-2">
                    {Object.entries(colors.info).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-3">
                        <div
                          className="w-16 h-12 rounded border border-neutral-200 shadow-sm"
                          style={{ backgroundColor: value }}
                        />
                        <div className="text-xs">
                          <div className="font-semibold">{key}</div>
                          <div className="text-neutral-500 font-mono">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Typography</h2>

          {/* Font Families */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Families</h3>
            <div className="space-y-4 bg-white p-6 rounded-lg shadow-md">
              {Object.entries(typography.fontFamilies).map(([key, value]) => (
                <div key={key} className="border-b border-neutral-200 pb-4 last:border-b-0">
                  <div className="text-sm font-semibold text-neutral-600 mb-1">{key}</div>
                  <div
                    className="text-2xl"
                    style={{ fontFamily: value }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </div>
                  <div className="text-xs text-neutral-500 font-mono mt-1">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Font Sizes */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Sizes</h3>
            <div className="space-y-3 bg-white p-6 rounded-lg shadow-md">
              {Object.entries(typography.fontSizes).map(([key, value]) => (
                <div key={key} className="flex items-baseline gap-4">
                  <div className="text-sm font-semibold text-neutral-600 w-16">{key}</div>
                  <div
                    className="flex-1"
                    style={{ fontSize: value }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </div>
                  <div className="text-xs text-neutral-500 font-mono w-24 text-right">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Font Weights */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Font Weights</h3>
            <div className="space-y-3 bg-white p-6 rounded-lg shadow-md">
              {Object.entries(typography.fontWeights).map(([key, value]) => (
                <div key={key} className="flex items-baseline gap-4">
                  <div className="text-sm font-semibold text-neutral-600 w-32">{key}</div>
                  <div
                    className="flex-1 text-xl"
                    style={{ fontWeight: value }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </div>
                  <div className="text-xs text-neutral-500 font-mono w-16 text-right">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Line Heights */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Line Heights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(typography.lineHeights).map(([key, value]) => (
                <div key={key} className="bg-white p-4 rounded-lg shadow-md">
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
        </section>

        {/* Spacing Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Spacing</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-3">
              {Object.entries(spacing).map(([key, value]) => (
                <div key={key} className="flex items-center gap-4">
                  <div className="text-sm font-semibold text-neutral-600 w-16">{key}</div>
                  <div
                    className="bg-primary-500 h-8"
                    style={{ width: value }}
                  />
                  <div className="text-xs text-neutral-500 font-mono">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Border Radius Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Border Radius</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {Object.entries(borderRadius).map(([key, value]) => (
              <div key={key} className="text-center">
                <div
                  className="w-24 h-24 mx-auto bg-primary-500 shadow-md mb-3"
                  style={{ borderRadius: value }}
                />
                <div className="text-sm font-semibold text-neutral-700">{key}</div>
                <div className="text-xs text-neutral-500 font-mono">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Shadows Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Shadows</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Object.entries(shadows).map(([key, value]) => (
              <div key={key} className="text-center">
                <div
                  className="w-full h-24 bg-white rounded-lg mb-3"
                  style={{ boxShadow: value }}
                />
                <div className="text-sm font-semibold text-neutral-700">{key}</div>
                <div className="text-xs text-neutral-500 font-mono break-all">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Breakpoints Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Breakpoints</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-4">
              {Object.entries(breakpoints).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between border-b border-neutral-200 pb-3 last:border-b-0">
                  <div className="text-lg font-semibold text-neutral-700">{key}</div>
                  <div className="text-sm text-neutral-500 font-mono">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Border Width Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Border Width</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-4">
              {Object.entries(borderWidth).map(([key, value]) => (
                <div key={key} className="flex items-center gap-4">
                  <div className="text-sm font-semibold text-neutral-600 w-16">{key}</div>
                  <div
                    className="flex-1 h-12 border-neutral-900"
                    style={{ borderWidth: value, borderStyle: 'solid' }}
                  />
                  <div className="text-xs text-neutral-500 font-mono w-16">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Opacity Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Opacity</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
            {Object.entries(opacity).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="relative h-20 bg-neutral-200 rounded-lg overflow-hidden mb-2">
                  <div
                    className="absolute inset-0 bg-primary-600"
                    style={{ opacity: value }}
                  />
                </div>
                <div className="text-sm font-semibold text-neutral-700">{key}</div>
                <div className="text-xs text-neutral-500 font-mono">{value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Animation Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Animation</h2>

          {/* Duration */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Duration</h3>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="space-y-3">
                {Object.entries(animation.duration).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-4">
                    <div className="text-sm font-semibold text-neutral-600 w-20">{key}</div>
                    <div className="text-xs text-neutral-500 font-mono w-24">{value}</div>
                    <button
                      className="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600"
                      style={{ transition: `all ${value} ease` }}
                    >
                      Hover me
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timing Functions */}
          <div>
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Timing Functions</h3>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="space-y-3">
                {Object.entries(animation.timingFunction).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-4">
                    <div className="text-sm font-semibold text-neutral-600 w-24">{key}</div>
                    <div className="text-xs text-neutral-500 font-mono flex-1">{value}</div>
                    <button
                      className="px-4 py-2 bg-secondary-500 text-white rounded hover:bg-secondary-600"
                      style={{ transition: `all 300ms ${value}` }}
                    >
                      Hover me
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Z-Index Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">Z-Index</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-3">
              {Object.entries(zIndex).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between border-b border-neutral-200 pb-3 last:border-b-0">
                  <div className="text-sm font-semibold text-neutral-600">{key}</div>
                  <div className="text-sm text-neutral-500 font-mono">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'
import pkg from './package.json'

// Everything the consumer provides (peer) or installs alongside (dependencies)
// must stay out of the bundle. Bundling `react/jsx-runtime` ties the output to
// the React version used at build time and breaks other React majors.
const externalPackages = [
  'react',
  'react-dom',
  ...Object.keys(pkg.dependencies ?? {}),
]
// Stylesheets (e.g. highlight.js themes) are bundled and injected via JS.
const isStyle = (id: string) => /\.(css|scss|sass)$/.test(id)
const isExternal = (id: string) =>
  !isStyle(id) &&
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [cssInjectedByJsPlugin(), svgr(), react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main-module.tsx'),
      name: 'ReactTechsLogos',
      // the proper extensions will be added
      fileName: 'react-techs-logos'
    },
    rollupOptions: {
      external: isExternal,
      // ES and CommonJS builds; every logo becomes its own file in logos/,
      // downloaded only when that logo is rendered.
      output: (['es', 'cjs'] as const).map((format) => {
        const ext = format === 'es' ? 'js' : 'cjs'
        return {
          format,
          exports: 'named' as const,
          entryFileNames: `react-techs-logos.${ext}`,
          chunkFileNames: (chunk: { name: string }) =>
            `logos/${chunk.name.replace(/\.svg$/, '')}.${ext}`,
        }
      }),
    },
  },
})

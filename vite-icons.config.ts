import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// Individual logos: `import { ClaudeLogo } from 'react-techs-logos/icons'`.
// One export per logo and no side effects, so bundlers keep only what is imported.
export default defineConfig({
  plugins: [svgr(), react()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/components/ReactTechsLogos/icons.ts'),
      formats: ['es', 'cjs'],
      fileName: 'icons',
    },
    rollupOptions: {
      external: (id) => id === 'react' || id.startsWith('react/'),
    },
  },
})

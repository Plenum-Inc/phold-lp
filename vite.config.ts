import { createServer, defineConfig } from 'vite'

export default defineConfig({
  plugins: [{
    name: 'render-landing-page',
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.tsx') || file.endsWith('.svg')) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
    transformIndexHtml: {
      // Render before Vite rewrites asset URLs for the deployment base path.
      order: 'pre',
      async handler(html, { server }) {
        const renderer = server ?? await createServer({
          configFile: false,
          server: { middlewareMode: true, ws: false, watch: null },
          optimizeDeps: { noDiscovery: true },
        })
        try {
          const { markup } = await renderer.ssrLoadModule('/src/main.tsx')
          return html.replace('<!--app-->', () => markup)
        } finally {
          if (!server) await renderer.close()
        }
      },
    },
  }],
})

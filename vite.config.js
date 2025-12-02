
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

// https://vite.dev/config/
{/*
export default defineConfig({
  plugins: [react(), {
    name: 'full-reload',
    handleHotUpdate({server}) {
      server.ws.send({type: "full-reload"})
      return []
    }
  }]
  ,server: {
    https: {
      key: fs.readFileSync('certs/localhost+2-key.pem'),
      cert: fs.readFileSync('certs/localhost+2.pem'),
    },
    host: true,
    port: 5173
  }
})
*/}

export default defineConfig(({ mode }) => {
  
  const useHttps = mode === 'development'

  return {
    plugins: [
      react(),
      {
        name: 'full-reload',
        handleHotUpdate({ server }) {
          server.ws.send({ type: 'full-reload' })
          return []
        },
      },
    ],

    ...(useHttps && {
      server: {
        https: {
          key: fs.readFileSync('certs/localhost+2-key.pem'),
          cert: fs.readFileSync('certs/localhost+2.pem'),
        },
        host: true,
        port: 5173,
      },
    }),
  }
})
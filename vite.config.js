import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    {
      name: 'explore-directory-index',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/explore/animal-care' || req.url === '/explore/animal-care/') {
            req.url = '/explore/animal-care/index.html';
          } else if (req.url === '/transformation' || req.url === '/transformation/') {
            req.url = '/transformation/index.html';
          } else if (req.url === '/scrooge' || req.url === '/scrooge/') {
            req.url = '/scrooge/index.html';
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        workspace: resolve(import.meta.dirname, 'workspace.html')
      }
    }
  }
});

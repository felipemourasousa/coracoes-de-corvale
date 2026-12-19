import { defineConfig } from 'vite';

// No GitHub Pages o site fica em /coracoes-de-corvale/; no `npm run dev` continua na raiz.
// O preview serve o build, então usa a mesma base dele.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview === true ? '/coracoes-de-corvale/' : '/',
}));

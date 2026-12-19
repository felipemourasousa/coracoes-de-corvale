// Caminho de uma imagem da pasta public/, respeitando o `base` do Vite
// (no GitHub Pages o site mora em /nome-do-repositorio/, não na raiz).
export function urlAsset(caminho: string): string {
  return import.meta.env.BASE_URL + caminho.replace(/^\//, '');
}

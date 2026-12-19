// Posição de cada card do carrossel da comitiva. Lógica pura, sem DOM.

/** Slot do card: 0 = centro, -1 = esquerda, 1 = direita. */
export function slotDe(indice: number, ativo: number, total: number): number {
  const d = (((indice - ativo) % total) + total) % total;
  return d > total / 2 ? d - total : d;
}

/** Um salto de 2 slots (esquerda ↔ direita) cruzaria o centro; quem chama deve esconder o card. */
export function atravessaCentro(antes: number, depois: number): boolean {
  return Math.abs(depois - antes) > 1;
}

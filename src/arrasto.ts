// Sentido do arrasto com o dedo no livro em folha única. Lógica pura, sem DOM.
export const ARRASTO_MIN_PX = 30;

/** null = toque simples ou rolagem vertical: a folha não vira. */
export function sentidoDoArrasto(dx: number, dy: number): 'proxima' | 'anterior' | null {
  if (Math.abs(dx) < ARRASTO_MIN_PX || Math.abs(dx) <= Math.abs(dy)) return null;
  return dx < 0 ? 'proxima' : 'anterior';
}

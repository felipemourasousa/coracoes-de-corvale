// Contas do arrasto e do canto da folha no livro. Lógica pura, sem DOM.
export const ARRASTO_MIN_PX = 30;

/** null = toque simples ou rolagem vertical: a folha não vira. */
export function sentidoDoArrasto(dx: number, dy: number): 'proxima' | 'anterior' | null {
  if (Math.abs(dx) < ARRASTO_MIN_PX || Math.abs(dx) <= Math.abs(dy)) return null;
  return dx < 0 ? 'proxima' : 'anterior';
}

export interface Ponto {
  x: number;
  y: number;
}
/** Anda `passo` px de `de` até `ate`, sem passar do destino. */
export function aproximar(de: Ponto, ate: Ponto, passo: number): Ponto {
  const falta = Math.hypot(ate.x - de.x, ate.y - de.y);
  if (falta <= passo) return ate;
  const f = passo / falta;
  return { x: de.x + (ate.x - de.x) * f, y: de.y + (ate.y - de.y) * f };
}

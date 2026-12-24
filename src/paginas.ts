// Regras puras do diário, separadas de main.ts para poderem ser testadas sem navegador.
export function cabecalhoEpisodio(n: number, capitulo: string): string {
  return 'Episódio ' + String(n).padStart(2, '0') + ' · ' + capitulo;
}

/* com total ímpar, a última página fica sem par à direita (undefined) */
export function emAberturas<T>(pages: T[]): [T, T | undefined][] {
  const spreads: [T, T | undefined][] = [];
  for (let i = 0; i < pages.length; i += 2) spreads.push([pages[i], pages[i + 1]]);
  return spreads;
}

/** Página em que começa o capítulo vizinho ao que está à vista. `primeira` e `ultima` são
    as páginas visíveis (0 = capa). null = não há para onde pular. */
export function inicioDoCapituloVizinho(
  inicios: number[],
  primeira: number,
  ultima: number,
  sentido: 'proxima' | 'anterior',
): number | null {
  if (sentido === 'proxima') return inicios.find((p) => p > ultima) ?? null;
  const abertos = inicios.filter((p) => p <= ultima);
  const destino = abertos.at(-2) ?? abertos[0] ?? null;
  return destino !== null && destino < primeira ? destino : null;
}

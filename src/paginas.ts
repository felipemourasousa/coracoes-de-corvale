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

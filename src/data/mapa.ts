// Pontos do mapa dos Vales: cada um reúne um trecho já jogado da jornada.
export interface PontoDoMapa {
  n: number;
  titulo: string;
  resumo: string;
  capitulos: number[];
  npcs: string[]; // chaves de NPC_DATA
  criaturas: string[];
  /* onde a mesa encontrou os NPCs e as criaturas do trecho: é o centro do
     grupo de tokens; em grupo de 3 ou mais, o meio da borda esquerda */
  tokens: { npcs?: [number, number]; bestiario?: [number, number] };
  /* centro do losango, nas coordenadas do viewBox do mapa (1200×1855) */
  x: number;
  y: number;
}
export const PONTOS_DO_MAPA: PontoDoMapa[] = [
  {
    n: 1,
    titulo: 'Corvale e arredores',
    resumo:
      'No campo de cevada, uma criatura de armadura antiga saiu do meio das espigas atrás de Willow, e o grupo a derrubou. Ao entardecer, na lareira da cidade, a vila discutiu o que fazer e quase se voltou contra os três.',
    capitulos: [4, 5, 6],
    npcs: ['willow', 'beaks', 'aleonora', 'liafail'],
    criaturas: ['criatura'],
    tokens: { npcs: [702, 1330], bestiario: [522, 1318] },
    x: 580,
    y: 1296,
  },
  {
    n: 2,
    titulo: 'A estrada e a casa dos Tubroot',
    resumo:
      'A caminho da fazenda, Uller, Althea e Kelvis pararam num riacho para fazer caldo de coelho. Nos Tubroot, trabalharam alguns dias recolhendo seiva, e Rudolph saiu de lá pintado de vermelho.',
    capitulos: [1, 2, 3, 4],
    npcs: ['lance', 'jade'],
    criaturas: [],
    tokens: { npcs: [480, 1367] },
    x: 497,
    y: 1355,
  },
  {
    n: 3,
    titulo: 'A cabana de Rosamund',
    resumo:
      'Rosamund recebeu o grupo à noite, explicou o que era o miasma e ensinou o ritual a Althea. Na volta para Corvale, ficou em aberto se seguiriam os rastros da criatura ou fariam o ritual.',
    capitulos: [7, 8],
    npcs: ['rosa'],
    criaturas: [],
    tokens: { npcs: [638, 1248] },
    x: 638,
    y: 1224,
  },
];

/* lugares físicos do filtro Locais; a descrição vem do card de mesmo título em
   lugares.ts, e as posições foram apontadas pelo Felipe no mapa */
export const LOCAIS_DO_MAPA = [
  { titulo: 'A vila de Corvale', nome: 'Vila de Corvale', x: 615, y: 1295 },
  { titulo: 'A casa dos Tubroot', nome: 'Casa dos Tubroot', x: 480, y: 1367 },
  { titulo: 'A cabana de Rosamund', nome: 'Cabana de Rosamund', x: 645, y: 1235 },
];

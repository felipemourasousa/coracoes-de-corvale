// Onde a mesa encontrou os NPCs e as criaturas: cada ponto agrupa os tokens de um trecho.
export interface PontoDoMapa {
  titulo: string;
  npcs: string[]; // chaves de NPC_DATA
  criaturas: string[];
  /* é o centro do grupo de tokens; em grupo de 3 ou mais, o meio da borda
     esquerda. Coordenadas da imagem do mapa (1200×1855) */
  tokens: { npcs?: [number, number]; bestiario?: [number, number] };
}
export const PONTOS_DO_MAPA: PontoDoMapa[] = [
  {
    titulo: 'Corvale e arredores',
    npcs: ['willow', 'beaks', 'aleonora', 'liafail'],
    criaturas: ['criatura'],
    tokens: { npcs: [702, 1330], bestiario: [522, 1318] },
  },
  {
    titulo: 'Casa dos Tubroot',
    npcs: ['lance', 'jade'],
    criaturas: [],
    tokens: { npcs: [480, 1367] },
  },
  {
    titulo: 'Casa da Rosamund',
    npcs: ['rosa'],
    criaturas: [],
    tokens: { npcs: [638, 1248] },
  },
];

/* Lugares do filtro Locais, na ordem da aba Mundo; a descrição vem do card de
   mesmo título em lugares.ts. `capitulos` são os que se passaram ali (vazio em
   lugar só citado) e x/y é onde a ponta do pin encosta no mapa. */
export interface LocalDoMapa {
  titulo: string;
  capitulos: number[];
  x: number;
  y: number;
}
export const LOCAIS_DO_MAPA: LocalDoMapa[] = [
  { titulo: 'Campos de Cevada', capitulos: [1, 4, 5], x: 545, y: 1328 },
  { titulo: 'Casa dos Tubroot', capitulos: [3, 4], x: 480, y: 1367 },
  { titulo: 'As Árvores da Seiva', capitulos: [3], x: 430, y: 1395 },
  { titulo: 'Corvale', capitulos: [6], x: 615, y: 1295 },
  { titulo: 'Casa da Rosamund', capitulos: [7, 8], x: 645, y: 1235 },
  { titulo: 'Os pântanos do sul', capitulos: [], x: 835, y: 1612 },
  /* posição aproximada: na mesa só se sabe que fica perto dos pântanos */
  { titulo: 'A Senhora Dolorosa', capitulos: [], x: 745, y: 1560 },
  { titulo: 'A Travessia do Sul', capitulos: [], x: 1065, y: 1370 },
];

// Tipos do conteúdo da campanha (src/data/).
export interface Heroi {
  name: string;
  epithet: string;
  role: string;
  art: string;
  icon: string;
  alt: string;
  caption: string;
  conceito: string;
  tags: string[];
  objetivos: string[];
  /* uma página por episódio: itens do que aconteceu e nota de mão */
  episodios: { n: number; itens: string[]; nota: string }[];
}
export interface Capitulo {
  n: number;
  title: string;
  art: string;
  alt: string;
  paras: string[];
}
export interface Episodio {
  n: number;
  title: string;
  chapters: Capitulo[];
}
export type TipoVinculo = 'ajuda' | 'vinculo' | 'misterio';
export interface NoGrafo {
  id: string;
  label: string;
  x: number;
  y: number;
  img?: string;
  pos?: string;
  initial?: string;
  center?: boolean;
  mystery?: boolean;
}
export interface ArestaGrafo {
  a: string;
  b: string;
  type: TipoVinculo;
  label: string;
  detail: string;
  bend: number;
  lo?: [number, number];
}
export interface Npc {
  title: string;
  role: string;
  bg: string[];
  mystery: string;
  nodes: NoGrafo[];
  edges: ArestaGrafo[];
}

import type { Npc, NoGrafo, TipoVinculo } from './tipos';
import { urlAsset } from '../assets';

// NPCs: background, mistério e grafo de vínculos. Só o que a mesa já revelou.
type HeroiId = 'uller' | 'althea' | 'kelvis';
function heroNode(id: HeroiId, x: number, y: number): NoGrafo {
  const faces = {
    uller: { label: 'Uller', img: urlAsset('/assets/asset-35.webp'), pos: '50% 50%' },
    althea: { label: 'Althea', img: urlAsset('/assets/asset-36.webp'), pos: '50% 50%' },
    kelvis: { label: 'Kelvis', img: urlAsset('/assets/asset-37.webp'), pos: '50% 50%' },
  };
  const f = faces[id];
  return { id: id, label: f.label, img: f.img, pos: f.pos, x: x, y: y };
}
export const NPC_DATA: Record<string, Npc> = {
  rosa: {
    title: 'Rosa',
    role: 'Passou o mapa e as orientações a Althea',
    bg: [
      'Rosa não aparece em cena no Episódio 01. O que chega à estrada é o que ela passou a Althea: um mapa e orientações poucas, com um caminho que não era claro.',
      'Com esse mapa, Althea juntou Uller e Kelvis na estrada e apontou o caminho da cidade, ainda a alguns dias dali.',
    ],
    mystery:
      'Quem Rosa é, onde está e o que espera que o grupo faça na cidade de destino ainda não foi revelado.',
    nodes: [
      { id: 'rosa', label: 'Rosa', initial: 'R', mystery: true, center: true, x: 50, y: 52 },
      heroNode('althea', 18, 36),
      heroNode('uller', 82, 26),
      heroNode('kelvis', 82, 78),
      {
        id: 'cidade',
        label: 'Cidade de destino',
        img: urlAsset('/assets/asset-24.webp'),
        pos: '50% 50%',
        x: 50,
        y: 13,
      },
    ],
    edges: [
      {
        a: 'rosa',
        b: 'althea',
        type: 'ajuda',
        label: 'mapa e orientações',
        detail: 'passou o mapa e as orientações do caminho',
        bend: -6,
      },
      {
        a: 'althea',
        b: 'uller',
        type: 'vinculo',
        label: 'na mesma comitiva',
        detail: 'segue a estrada com Althea',
        bend: -7,
      },
      {
        a: 'althea',
        b: 'kelvis',
        type: 'vinculo',
        label: 'na mesma comitiva',
        detail: 'segue a estrada com Althea',
        bend: 17,
        lo: [0, 8],
      },
      {
        a: 'rosa',
        b: 'cidade',
        type: 'misterio',
        label: 'o que espera lá?',
        detail: 'o que Rosa espera do grupo na cidade não foi revelado',
        bend: 10,
      },
      {
        a: 'althea',
        b: 'cidade',
        type: 'misterio',
        label: 'destino do mapa',
        detail: 'a cidade fica a alguns dias; o nome não foi dito na sessão',
        bend: -8,
      },
    ],
  },
  jade: {
    title: 'Jade',
    role: 'Uma das crianças da casa dos Tubroot',
    bg: [
      'Jade é uma das crianças da casa dos Tubroot, onde a comitiva passou alguns dias trabalhando na recolha da seiva.',
      'Na despedida, conversou a sós com Kelvis, longe dos ouvidos dos outros. Ele voltou um pouco triste, pegou as coisas e a viagem seguiu.',
    ],
    mystery:
      'O que Jade e Kelvis disseram um ao outro ninguém ouviu. O motivo da tristeza dele também ficou em aberto.',
    nodes: [
      {
        id: 'jade',
        label: 'Jade',
        img: urlAsset('/assets/asset-38.webp'),
        pos: '50% 50%',
        center: true,
        x: 50,
        y: 46,
      },
      heroNode('uller', 18, 24),
      heroNode('kelvis', 82, 28),
      { id: 'lance', label: 'Lance Tubroot', initial: 'L', x: 18, y: 74 },
      heroNode('althea', 82, 78),
    ],
    edges: [
      {
        a: 'jade',
        b: 'kelvis',
        type: 'vinculo',
        label: 'conversa a sós',
        detail: 'conversou a sós com Kelvis na despedida; ele voltou um pouco triste',
        bend: -7,
      },
      {
        a: 'jade',
        b: 'lance',
        type: 'vinculo',
        label: 'criança da casa',
        detail: 'Jade é uma das crianças da casa de Lance Tubroot',
        bend: 6,
      },
      {
        a: 'lance',
        b: 'uller',
        type: 'ajuda',
        label: 'ajudou na seiva',
        detail: 'ajudou Lance a recolher a seiva e brincou com as crianças da casa',
        bend: -7,
      },
      {
        a: 'lance',
        b: 'althea',
        type: 'ajuda',
        label: 'ajudou na seiva',
        detail: 'ajudou na seiva, contou história às crianças e deixou chá e mudinha',
        bend: 8,
      },
      {
        a: 'lance',
        b: 'kelvis',
        type: 'ajuda',
        label: 'ajudou na seiva',
        detail: 'ajudou na seiva e caiu na armadilha das crianças',
        bend: 17,
        lo: [0, 8],
      },
    ],
  },
  lance: {
    title: 'Lance Tubroot',
    role: 'Chefe da casa dos Tubroot',
    bg: [
      'Lance Tubroot é o chefe da casa onde a comitiva parou. Ele pediu ajuda no trabalho e no transporte, ensinou os três a recolher a seiva das árvores e os jarros foram enchendo para a carroça de Kelvis.',
      'As crianças da casa tramaram contra Kelvis, ouviram a história de Althea e pintaram Rudolph de vermelho. Na despedida, Althea recomendou um chá à esposa de Lance e plantou uma mudinha atrás da casa.',
    ],
    mystery:
      'A esposa de Lance ainda não tem nome na crônica. Também não se sabe se o chá e a mudinha vão ajudar.',
    nodes: [
      { id: 'lance', label: 'Lance Tubroot', initial: 'L', center: true, x: 50, y: 48 },
      heroNode('uller', 18, 26),
      heroNode('althea', 82, 26),
      {
        id: 'jade',
        label: 'Jade',
        img: urlAsset('/assets/asset-38.webp'),
        pos: '50% 50%',
        x: 18,
        y: 76,
      },
      heroNode('kelvis', 82, 76),
    ],
    edges: [
      {
        a: 'lance',
        b: 'uller',
        type: 'ajuda',
        label: 'seiva e brincadeiras',
        detail: 'ajudou Lance a recolher a seiva; as crianças pintaram Rudolph de vermelho',
        bend: -6,
        lo: [-5, -3],
      },
      {
        a: 'lance',
        b: 'althea',
        type: 'ajuda',
        label: 'chá e mudinha',
        detail: 'ajudou na seiva e deixou recomendação de chá e uma mudinha plantada',
        bend: 6,
        lo: [5, -3],
      },
      {
        a: 'lance',
        b: 'kelvis',
        type: 'ajuda',
        label: 'seiva e crianças',
        detail: 'ajudou na seiva e capturou as três crianças num abraço só',
        bend: 6,
      },
      {
        a: 'lance',
        b: 'jade',
        type: 'vinculo',
        label: 'criança da casa',
        detail: 'Jade é uma das crianças da casa dos Tubroot',
        bend: -6,
      },
      {
        a: 'jade',
        b: 'kelvis',
        type: 'misterio',
        label: 'conversa a sós',
        detail: 'conversaram a sós na despedida; ninguém ouviu o que foi dito',
        bend: 7,
      },
    ],
  },
};
export const TYPE_LABEL: Record<TipoVinculo, string> = {
  ajuda: 'ajuda',
  vinculo: 'vínculo',
  misterio: 'mistério',
};

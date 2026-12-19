// Lugares do Mundo. Só entram lugares visitados/revelados em jogo.
import { urlAsset } from '../assets';
export interface Lugar {
  classe: string;
  img: string;
  alt: string;
  selo: string;
  titulo: string;
  focoRio: boolean;
  paras: string[];
}
export const LUGARES: Lugar[] = [
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-20.webp'),
    alt: 'Estrada atravessando colinas verdes sob céu claro',
    selo: 'Visitado · Ep. 01',
    titulo: 'A estrada de cevada',
    focoRio: false,
    paras: [
      'Foi numa estrada de terra entre plantações de cevada que os três se encontraram, de manhã. Althea trazia o mapa e as orientações de Rosa, e a cidade de destino ainda ficava a alguns dias.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-21.webp'),
    alt: 'Rio correndo entre pedras e mata no vale',
    selo: 'Visitado · Ep. 01',
    titulo: 'O riacho',
    focoRio: true,
    paras: [
      'Parada sem nome para limpar os coelhos e fazer o caldo de Uller, com um ovo cozido boiando. Kelvis comeu quase tudo, voltou pálido da água e se recuperou com o chá de boldo de Althea.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-10.webp'),
    alt: 'Casas de telhado de palha de uma vila do vale',
    selo: 'Visitado · Ep. 01',
    titulo: 'A casa dos Tubroot',
    focoRio: false,
    paras: [
      'Lance Tubroot recebeu a comitiva para alguns dias de trabalho na seiva. Na casa moram ele, a esposa e as crianças. Rudolph saiu de lá pintado de vermelho.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-22.webp'),
    alt: 'Árvore grande à beira de um lago tranquilo na mata',
    selo: 'Visitado · Ep. 01',
    titulo: 'As árvores da seiva',
    focoRio: false,
    paras: [
      'Recolher seiva é trabalho de olho treinado: identificar a árvore boa e o ponto certo de corte, como quem sangra uma seringueira. Cada um dos três achou seu jeito de enxergar a árvore certa.',
      'Uller leu as marcas antigas no chão, Althea aprendeu vendo Lance fazer uma vez, e Kelvis contou com o corvo, que sabe qual árvore está boa e qual está seca.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-23.webp'),
    alt: 'Mata fechada e úmida, com névoa entre as árvores',
    selo: 'Ao redor',
    titulo: 'A mata e a névoa',
    focoRio: false,
    paras: [
      'Entre um lugar habitado e outro, a mata fecha e a névoa desce. Ninguém atravessa essa parte do vale sem motivo.',
      'No Episódio 01, a comitiva só passou pela beirada. O que tem lá dentro ainda não apareceu na mesa.',
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-24.webp'),
    alt: 'Montanhas e floresta sob névoa, sem revelar o destino',
    selo: 'Ainda não visitada',
    titulo: 'A cidade de destino',
    focoRio: false,
    paras: [
      'Fica a alguns dias de estrada, com os jarros na carroça. O nome não foi dito na sessão, e o que Rosa espera que o grupo faça lá continua em aberto.',
    ],
  },
  {
    classe: 'place wide reveal',
    img: urlAsset('/assets/asset-25.webp'),
    alt: 'Ilustração de um dragão verde enrolado numa pedra antiga',
    selo: 'Histórias de fogueira',
    titulo: 'O que o vale conta',
    focoRio: false,
    paras: [
      'Todo vale tem suas histórias: criaturas na mata, ossos gigantescos no Norte, heranças que ninguém sabe de onde vieram. Uller já comeu carne de monstro uma vez e garante que era maravilhosa.',
      'Nada disso foi confirmado em cena ainda.',
    ],
  },
];

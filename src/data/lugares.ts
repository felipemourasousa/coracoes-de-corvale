// Lugares do Mundo. Só entram lugares físicos visitados ou citados em jogo.
import { urlAsset } from '../assets';
export interface Lugar {
  classe: string;
  img: string;
  alt: string;
  selo: string;
  titulo: string;
  /* como o lugar é, em cerca de 3 linhas do card */
  descricao: string;
  /* o que aconteceu ali: uma frase curta por episódio */
  historia: { ep: number; texto: string }[];
}
export const LUGARES: Lugar[] = [
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-20.webp'),
    alt: 'Estrada atravessando colinas verdes sob céu claro',
    selo: 'Visitado · Ep. 01 e 02',
    titulo: 'Campos de Cevada',
    descricao:
      'Plantações douradas dos dois lados de uma estrada de terra, nos arredores de Corvale. A cevada bate na cintura de um adulto e no peito de uma criança, e dali já se vê a vila no alto da colina.',
    historia: [
      {
        ep: 1,
        texto:
          'Os três pegaram a estrada rumo aos Tubroot e, na volta, viram a criatura sair da cevada atrás de Willow.',
      },
      {
        ep: 2,
        texto:
          'Kelvis, Uller e Rudolph derrubaram a criatura, e Uller fez um círculo de sal em volta do corpo.',
      },
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-10.webp'),
    alt: 'Casas de telhado de palha de uma vila do vale',
    selo: 'Visitado · Ep. 01',
    titulo: 'Casa dos Tubroot',
    descricao:
      'Clareira no meio de um pomar, na base de uma colina, com um celeiro alaranjado ao fundo. Lance mora ali com a esposa e doze filhos, e os mais velhos trabalham na colheita da seiva-mel.',
    historia: [
      {
        ep: 1,
        texto:
          'O grupo trabalhou alguns dias com Lance e a família, e Rudolph saiu de lá pintado de vermelho.',
      },
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-22.webp'),
    alt: 'Árvore grande à beira de um lago tranquilo na mata',
    selo: 'Visitado · Ep. 01',
    titulo: 'As Árvores da Seiva',
    descricao:
      'Pomar de macieiras plantado na base da colina, que de longe passa por um bosque natural. Nos troncos há torneirinhas fincadas, e delas pinga um líquido dourado em baldes de madeira. De perto, o cheiro é adocicado.',
    historia: [
      {
        ep: 1,
        texto: 'Lance ensinou o corte, e cada um achou seu jeito de reconhecer a árvore boa.',
      },
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-11.webp'),
    alt: 'Praça de uma vila de telhados de palha ao entardecer, com tochas e mesa posta',
    selo: 'Visitado · Ep. 02',
    titulo: 'Corvale',
    descricao:
      'Vila de umas trinta casas no alto de uma colina, para onde parecem voltar todas as estradas do meio do vale. Em volta há campos de cevada, pomares de macieira e muitos corvos. No fim da tarde, cheira a lenha queimada.',
    historia: [
      {
        ep: 2,
        texto:
          'Na lareira da cidade, a vila discutiu o que fazer e quase se voltou contra os três.',
      },
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-12.webp'),
    alt: 'Floresta à noite, com uma pessoa de tocha na mão entre as árvores',
    selo: 'Visitado · Ep. 02',
    titulo: 'Casa da Rosamund',
    descricao:
      'Cabana ao lado de um riacho, a alguns quilômetros da vila. Do lado de fora há uma hortinha e um caldeirão sobre a fogueira. Dentro, as prateleiras vão mais alto do que Rosamund alcança.',
    historia: [
      {
        ep: 2,
        texto: 'O grupo dormiu ali, soube o que era o miasma, e Althea aprendeu o ritual.',
      },
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-23.webp'),
    alt: 'Mata fechada e úmida, com névoa entre as árvores',
    selo: 'Citado · ainda não visitado',
    titulo: 'Os pântanos do sul',
    descricao:
      'Uma planície de brejos, canais parados e juncos doentes, que segue para o sudeste até onde a vista alcança. Árvores mortas e retorcidas saem da água oleosa, e quase não há chão seco onde pisar.',
    historia: [
      {
        ep: 2,
        texto: 'Willow contou que já tinha sentido, perto dali, um medo sem motivo aparente.',
      },
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-28.webp'),
    alt: 'Mata ensolarada com uma pedra coberta de musgo entre as árvores',
    selo: 'Citado · ainda não visitado',
    titulo: 'A Senhora Dolorosa',
    descricao:
      'Uma pedra perto dos pântanos do sul, onde os praticantes dos antigos costumes faziam um ritual todos os anos. A mesa ainda não viu como ela é.',
    historia: [
      {
        ep: 2,
        texto:
          'Rosamund contou que o ritual dali contém o miasma e não é feito há anos, talvez uma década.',
      },
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-24.webp'),
    alt: 'Montanhas e floresta sob névoa, sem revelar o lugar',
    selo: 'Citado · ainda não visitado',
    titulo: 'A Travessia do Sul',
    descricao:
      'Povoado à beira do rio, no extremo sudeste dos Vales, com casebres velhos, tavernas e uma balsa que leva para fora da região. Em volta, o terreno é pedregoso demais para quase toda plantação.',
    historia: [
      {
        ep: 2,
        texto: 'Rosamund contou que vinha dali a sábia que revezava o ritual com ela, já falecida.',
      },
    ],
  },
];

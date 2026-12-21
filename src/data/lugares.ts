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
    img: urlAsset('/assets/asset-20.webp'),
    alt: 'Campo de cevada ao lado de uma estrada, entre colinas verdes',
    selo: 'Visitado · Ep. 02',
    titulo: 'O campo de cevada',
    focoRio: false,
    paras: [
      'Nos arredores de Corvale, junto à estrada. Willow brincava ali havia horas, sempre sozinha, quando a criatura saiu da cevada, que alcançava a cintura de Kelvis e o peito dela.',
      'Os rastros no chão amassado vinham do sul e ficavam mais fracos à distância. Uller deixou um círculo de sal em volta do corpo.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-10.webp'),
    alt: 'Casas de telhado de palha de uma vila do vale',
    selo: 'Visitado · Ep. 02',
    titulo: 'A vila de Corvale',
    focoRio: false,
    paras: [
      'Fica no alto de uma colina, para onde todas as estradas do meio do vale parecem voltar. Ao fim da tarde, cheira a lenha queimada e os vizinhos conversam às portas.',
      'As decisões são tomadas em conjunto, como sempre foi em Corvale. No mapa original, a vila aparece como Ravensdale.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-11.webp'),
    alt: 'Praça de uma vila de telhados de palha ao entardecer, com tochas e mesa posta',
    selo: 'Visitado · Ep. 02',
    titulo: 'A lareira da cidade',
    focoRio: false,
    paras: [
      'Ponto de encontro e refúgio da comunidade. Foi ali que Willow contou tudo, que Liafail despejou suas lendas, que Aleonora propôs a milícia e que Beaks pediu cautela.',
      'A vila quase se voltou contra os três, até Althea e Kelvis falarem. Beaks encerrou a reunião e mandou todos para casa, de portas trancadas.',
    ],
  },
  {
    classe: 'place reveal',
    img: urlAsset('/assets/asset-12.webp'),
    alt: 'Floresta à noite, com uma pessoa de tocha na mão entre as árvores',
    selo: 'Visitado · Ep. 02',
    titulo: 'A cabana de Rosamund',
    focoRio: false,
    paras: [
      'Fica nos arredores da vila, a alguns quilômetros, ao lado de um riacho, com horta e um caldeirão sobre a fogueira. Rosamund mora sozinha.',
      'O grupo chegou à noite, com uma tocha, por um caminho entre a cevada e o mato que Althea conhecia bem. Ali dormiram, e Rosamund explicou o miasma e ensinou o ritual.',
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
    img: urlAsset('/assets/asset-23.webp'),
    alt: 'Mata fechada e úmida, com névoa entre as árvores',
    selo: 'Citado · ainda não visitado',
    titulo: 'Os pântanos do sul',
    focoRio: false,
    paras: [
      'Rosamund os cita como o lugar perto de onde fica a pedra do ritual. Willow sentiu o mesmo medo sem motivo quando esteve perto deles.',
      'Os rastros da criatura vinham do sul, mas ninguém disse que levam até lá.',
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-28.webp'),
    alt: 'Mata ensolarada com uma pedra coberta de musgo entre as árvores',
    selo: 'Citado · ainda não visitado',
    titulo: 'A Senhora Dolorosa',
    focoRio: false,
    paras: [
      'Uma pedra perto dos pântanos, onde os praticantes dos antigos costumes faziam o ritual para manter o miasma contido. Rosamund o fazia todos os anos, revezando com outra sábia.',
      'Faz anos, talvez uma década, desde a última vez. Althea aprendeu o ritual: algumas danças, palavras recitadas, queimar alguma coisa e passar ao redor.',
    ],
  },
  {
    classe: 'place mystery reveal',
    img: urlAsset('/assets/asset-24.webp'),
    alt: 'Montanhas e floresta sob névoa, sem revelar o lugar',
    selo: 'Citado · ainda não visitado',
    titulo: 'A Travessia do Sul',
    focoRio: false,
    paras: [
      'Rosamund só a menciona: de lá vinha a sábia que revezava com ela no ritual, e que morreu algum tempo atrás. Nada mais foi dito sobre o lugar.',
    ],
  },
  {
    classe: 'place wide reveal',
    img: urlAsset('/assets/asset-25.webp'),
    alt: 'Ilustração de um dragão verde enrolado numa pedra antiga',
    selo: 'Histórias de fogueira e de livro',
    titulo: 'O que o vale conta',
    focoRio: false,
    paras: [
      'Todo vale tem suas histórias: criaturas na mata, ossos gigantescos no Norte, heranças que ninguém sabe de onde vieram. Uller já comeu carne de monstro uma vez e garante que era maravilhosa.',
      'Uma dessas histórias ganhou corpo no Episódio 02, pelo livro de capa dourada que Althea leu na cabana de Rosamund. Gwyrdolin foi um reino governado pelos grandes taumaturgos, os fazedores de milagres. Eles guerrearam entre si com a magia antiga, até o reino desmoronar e deixar só ruínas pelo vale.',
      'O miasma seria o resíduo de uma dessas armas, e provavelmente não o único. Rosamund suspeita que as proteções do vale estão enfraquecendo. Do resto das histórias, nada foi confirmado em cena ainda.',
    ],
  },
];

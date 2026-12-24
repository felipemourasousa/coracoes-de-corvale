// Personagens da comitiva. Episódio novo: mais uma entrada em `episodios`, uma página cada.
import type { Heroi } from './tipos';
import { urlAsset } from '../assets';

export const HEROES: Heroi[] = [
  {
    name: 'Uller',
    epithet: 'o caçador que cozinha',
    role: 'Caçador e cozinheiro',
    art: urlAsset('/assets/asset-29.webp'),
    icon: urlAsset('/assets/asset-30.webp'),
    alt: 'Uller com arco, caça na mão e o cachorro Rudolph ao lado',
    caption: 'Uller e Rudolph, o melhor amigo dele',
    conceito:
      'Filho de mãe humana e pai élfico que fugiu quando ele era bebê, Uller é visto com desconfiança nas aldeias e se sente em casa na mata. Rastreador dos ermos e cozinheiro excelente, já comeu carne de monstro para sobreviver e desde então testa todo ingrediente estranho. Com ele vai Rudolph, mastim salvo dos lobos ainda filhote, que se tornou seu grande amigo.',
    tags: ['Elfo Silvestre', 'Rastreador dos Ermos', 'Cozinheiro Excelente', 'Mastim Imponente'],
    objetivos: [
      'Encontrar o pai élfico que abandonou ele e a mãe',
      'Ficar forte para rastrear e caçar o lendário Greedy Dragon',
      'Criar um livro de receitas com ingredientes de monstros',
      'Treinar Rudolph para ser mais obediente e menos comilão',
    ],
    episodios: [
      {
        n: 1,
        itens: [
          'Fez um caldo com os dois coelhos perto do riacho, com um ovo de cocatriz boiando no meio.',
          'Contou que o livro de receitas começou com a carne de um monstro, comida no desespero, perdido na floresta.',
          'Pediu a Kelvis para amolar a faca velha e saiu com a oferta de um cabo novo.',
          'Reconheceu as árvores da seiva pelas marcas dos cortes antigos.',
        ],
        nota: 'Ep. 01: saiu dos Tubroot com os jarros de seiva e o Rudolph pintado de vermelho.',
      },
      {
        n: 2,
        itens: [
          'Examinou a criatura caída: rastros vindos do sul, símbolos de Gwyrdolin no elmo.',
          'Fez o círculo de sal ao redor do corpo, seguindo um costume que já tinha visto.',
          'Ouviu de Rosa que o destino dele está ligado aos antigos costumes e que o pai talvez não seja quem ele pensa.',
          'Ganhou o caderno de capa esverdeada e começou o livro de receitas.',
        ],
        nota: 'Ep. 02: o pai talvez não seja quem ele pensa.',
      },
    ],
  },
  {
    name: 'Althea',
    epithet: 'a viajante que cuida',
    role: 'Viajante e curandeira',
    art: urlAsset('/assets/asset-31.webp'),
    icon: urlAsset('/assets/asset-32.webp'),
    alt: 'Althea de manto e capuz, com vidrinhos e ervas na bolsa',
    caption: 'Althea, vidrinhos batendo no cinto',
    conceito:
      'Althea viaja pelos Vales com ervas, vidrinhos e remédios simples no cinto, parando onde alguém precisa de ajuda. É médica talentosa, capaz de aliviar a dor na hora e operar no meio do campo, e pensa mais nos outros do que nela mesma. O passado dela tem um lado criminoso que ela não conta, e um voto que ela não quebra: nada de violência, nem em pensamento. Foi com o mapa e as orientações de Rosa que ela juntou Uller e Kelvis na estrada.',
    tags: ['Curar os doentes', 'Viajado', 'Coração de ouro', 'Médico talentoso'],
    objetivos: [
      'Aprender novas técnicas e receitas de remédios',
      'Ajudar as pessoas a seguirem o melhor caminho, numa segunda chance',
      'Ser fiel ao voto e nunca ceder a atos ou pensamentos agressivos',
      'Salvar cada paciente, porque perder um é uma desgraça',
    ],
    episodios: [
      {
        n: 1,
        itens: [
          'Guiou o grupo até os Tubroot com um mapa e as poucas orientações de Rosamund.',
          'Provou o ovo de cocatriz, depois de conferir que tinha remédio para uma reação.',
          'Aprendeu o corte da seiva vendo Lance fazer, passo a passo.',
          'Notou que Kelvis andava distante e ouviu dele que a lâmina é uma herança.',
        ],
        nota: 'Ep. 01: curou o mal-estar de Kelvis com chá de boldo, contou história para as crianças dos Tubroot e deixou chá e uma mudinha plantada para a esposa de Lance.',
      },
      {
        n: 2,
        itens: [
          'Salvou Willow e a levou para longe da criatura, falando com calma apesar do medo.',
          'Segurou o pânico da vila com fatos, no lugar das lendas.',
          'Entregou o potinho de seiva-mel a Rosa e contou o que tinha acontecido.',
          'Combinou com Beaks o sinal da fogueira de folhas verdes.',
          'Leu o livro de capa dourada e aprendeu o ritual da Senhora Dolorosa.',
          'Confessou que não consegue empunhar uma arma, por causa da segunda chance que recebeu.',
        ],
        nota: 'Ep. 02: sabe o ritual, mas não consegue empunhar uma arma.',
      },
    ],
  },
  {
    name: 'Kelvis',
    epithet: 'o ferreiro da carroça',
    role: 'Ferreiro itinerante',
    art: urlAsset('/assets/asset-33.webp'),
    icon: urlAsset('/assets/asset-34.webp'),
    alt: 'Kelvis com o martelo de ferreiro no ombro',
    caption: 'Kelvis, quase 1,90 m de ferreiro',
    conceito:
      'Kelvis puxa a própria carroça de vila em vila, consertando peças de metal com a forja que carrega junto. É forte como touro, levanta peso que dois homens não levantam e quebra coisa sem querer. Tem coração de ouro, defende os fracos e é facilmente explorado por isso. Um corvo o segue para onde ele vai, ligado à lâmina de lança herdada do pai, de um metal que ele não reconhece. A cabeça dele vive longe da bigorna: a filha desapareceu, e cada vila é uma chance de pista.',
    tags: ['Ferreiro', 'Forte como touro', 'Coração de Ouro', 'Lança do Corvo (Herança)'],
    objetivos: [
      'Trabalhar de vila em vila atrás de qualquer pista sobre a filha',
      'Não cair antes de encontrar a filha',
      'Ajudar quem estiver perdido, para ninguém passar pela dor que ele carrega',
      'Descobrir se o legado sombrio da linhagem tem a ver com o desaparecimento dela',
    ],
    episodios: [
      {
        n: 1,
        itens: [
          'Amolou a faca de Uller e ofereceu um cabo que sobrava na carroça.',
          'Comeu o caldo todo, menos o ovo, e passou mal mesmo assim.',
          'Achou as árvores saudáveis com a ajuda do corvo, que ia de galho em galho.',
          'Levou os jarros de seiva na carroça.',
          'Disse a Althea que era bom estar perto de uma família tão grande.',
        ],
        nota: 'Ep. 01: armou armadilha para as crianças dos Tubroot, mostrou a lâmina do pai ao grupo e conversou a sós com Jade na despedida. Voltou triste, e ninguém ouviu o que foi dito.',
      },
      {
        n: 2,
        itens: [
          'Abraçou a criatura para salvar Willow e não a soltou.',
          'Defendeu o grupo diante da vila, lembrando as ferramentas que consertou lá.',
          'Conversou a sós com Aleonora e contou que a criatura sabia lutar.',
          'Limpou os lugares altos da cabana de Rosa até ela mandar parar.',
          'Dormiu em paz depois do chá de Rosa e acordou revigorado.',
        ],
        nota: 'Ep. 02: dormiu em paz depois do chá de Rosa.',
      },
    ],
  },
];

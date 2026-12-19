// Episódios e crônica do diário. pageOffset: páginas dos episódios anteriores (numeração nunca reseta).
import type { Capitulo, Episodio } from './tipos';

export const CHAPTERS: Capitulo[] = [
  {
    n: 1,
    title: 'Três viajantes na estrada de cevada',
    art: '/assets/asset-20.webp',
    alt: 'Viajantes atravessando as colinas do vale',
    paras: [
      'A estrada cortava as plantações de cevada quando os três se encontraram, cada um vindo de um canto. Uller assobiou e Rudolph veio correndo pelo meio do campo. Althea chegou com os vidrinhos batendo no cinto, e logo atrás veio o barulho da carroça de Kelvis nas pedras, com o corvo pousado numa quina, grasnando até tirar o ferreiro dos próprios pensamentos.',
      'Era Althea quem tinha o caminho: um mapa e as orientações de Rosa, poucas e nada claras. Mas ela está acostumada a isso. Segue em frente, acha alguém e pergunta. Pegou um galho no chão para usar de bastão, apontou a direção e tomou a dianteira. Rudolph viu o galho e disparou para brincar. Althea firmou os pés, quebrou um pedaço e sacudiu para ele, já chamando pelo nome: "Rudolph."',
      'Quando Althea mostrou o mapa, Uller pegou o papel e girou para olhar. Ela virou de volta, sem cerimônia. O grupo sabia o nome da cidade e a direção geral, e o resto se resolvia perguntando pelo caminho. Chegando perto, Uller garantia, ele achava as pistas: "Eu sou um caçador, eu sou um rastreador."',
      'O papel do mapa estava quase novo, e isso chamou mais atenção do caçador do que o caminho desenhado nele. Pediu para ficar com a folha depois, para o livro de receitas, e bateu na panelinha que carrega para deixar claro. É que Uller quer aprender a usar ingredientes raros, coisas que ninguém provou, e já avisou que os companheiros vão ser os provadores. Althea riu da ideia do jeito dela: chamam ela de várias coisas, e o que ela gosta mesmo é de encontrar quem precisa de ajuda. Kelvis falou do trabalho de ferreiro e da panela que faltava na próxima parada.',
      'Foi aí que Uller apresentou o cachorro, mão na cabeça dele: "Esse aqui é o Rudolph, ele é o meu melhor amigo." Kelvis jogou um pedaço de carne seca para o corvo, que pegou no ar, e quando perguntaram se a ave era companheira animal dele, ele desconversou. Os dois só se ajudam, disse, e o corvo às vezes acorda ele sem precisar.',
      'A cidade ficava a alguns dias de estrada, e cada um tinha seu motivo para ir. Uller tinha ouvido falar de uma coisa que só se faz naquela região e queria aprender, além de precisar de dinheiro para papel. Lá tinha uma espécie de seiva e um pomar, e ingrediente novo sempre rende receita. Mostrou os dois coelhos que carregava, e alguém comentou que aquilo era muito diferente. Kelvis, por sua vez, tinha terminado o trabalho na cidade anterior. Perguntaram por que ele não usava um burrinho ou um cavalo para puxar a carroça, e a resposta foi simples: animal é caro, ele ainda não consegue comprar. Já teve um, precisou se desfazer. Agora diz que puxar a carroça mantém o condicionamento, e que um dia compra outro, junto com uma bigorna maior.',
      'Entre um assunto e outro, falaram do Norte, de ossos gigantescos, de procurar coisas ou pessoas e de ficar mais forte. E a estrada seguiu.',
    ],
  },
  {
    n: 2,
    title: 'Caldo de coelho, um ovo estranho e um chá de boldo',
    art: '/assets/asset-21.webp',
    alt: 'Rio correndo entre pedras e mata no vale',
    paras: [
      'Perto do riacho, o grupo parou para limpar os coelhos e fazer um caldo. Enquanto Uller cuidava do fogo, Althea foi procurar ervas. Tirou da bolsa os amarradinhos de plantas que carrega, uns enrolados em tecido, outros pendurados para secar, e cortou cada um no lugar certo com uma faquinha. Muita daquilo serve para chá e remédio, e estava começando a florescer.',
      'Foi então que Uller apresentou um ovo cozido. Admitiu que é difícil vender aquilo, porque ninguém acredita, mas que tem que comer. E contou a história por trás: uma vez, caçando um monstro, se perdeu na floresta por alguns dias e, no desespero, comeu a carne da criatura. Foi a coisa mais maravilhosa do mundo. Garantiu que não fazia mal, que tinha pesquisado muito e que a parte do veneno eles cortaram. E que ele comeria primeiro. Althea mexeu na bolsa, e os vidrinhos bateram uns nos outros.',
      'Kelvis, enquanto isso, soltou as cordas da lona da carroça e mostrou o que carrega: um fole portátil, um pano vermelho embrulhado e uma lima. Estava com dificuldade para cortar a pele do coelho e pediu a faca de Uller emprestada. A faca era velha, quase sem cabo, a madeira gasta até o osso. Um ferreiro não vê aquilo sem querer arrumar, e Kelvis estranhou. Uller admitiu que fica vidrado no papel e deixa essas coisas para trás. Madeira não é a área de Kelvis, mas ele tinha um cabo extra na carroça e ofereceu. Uller agradeceu. Alguém, em algum momento, planejou tirar um pedacinho de comida para o cachorro quando os outros estivessem distraídos.',
      'O caldo ficou pronto com o ovo boiando no meio. Kelvis comeu tudo, menos o ovo. Não era por mal, só não estava acostumado. Uller disse que um dia ainda vão pedir para ele cozinhar um rabo de alguma criatura estranha. Os temperos eram diferentes do que Kelvis conhecia, talvez um pouco gordurosos, e Uller fez nota mental para colocar menos da próxima vez. Perguntou se Althea tinha algum tempero das viagens dela, mas o que ela carrega é mais medicinal. Uma vez tentou fazer um frango com planta de cura e estragou a carne.',
      'Não demorou para o caldo cobrar o preço. Kelvis foi até o riacho, jogou água no rosto e voltou pálido. A mesa riu: RPG contemplativo e rústico, e o herói lutando contra o próprio organismo. Althea pôs uma caneca de lata no fogo com flores para aquecer, enquanto Kelvis dizia que estava morto. Ela perguntou se ele tinha caneca, de chifre de algum animal estranho. Ele tinha. O chá levava boldo e outras florzinhas, com um gostinho que neutralizava o gosto ruim. Kelvis tomou.',
    ],
  },
  {
    n: 3,
    title: 'A casa dos Tubroot',
    art: '/assets/asset-10.webp',
    alt: 'Casas de telhado de palha de uma vila do vale',
    paras: [
      'Depois do descanso no riacho, a estrada levou os três até a casa dos Tubroot, uma família grande, daquelas em que sempre tem criança correndo pelo quintal. As da casa logo fizeram amizade com Rudolph. Kelvis observava a brincadeira sorrindo, até o olhar se perder no horizonte. "Alegria da casa", comentou alguém.',
      'Quem recebeu o grupo foi Lance, o chefe da casa. A conversa começou leve, falando até de beterraba, que Kelvis disse fazer muito tempo que não comia, e logo chegou ao pedido: os Tubroot precisavam de uma mão no trabalho e no transporte. Althea brincou que só tinha aquela roupa e não queria sujar muito. Uller explicou que só tem uma muda, e que quando precisa lavar, entra no rio, toma banho e lava a roupa junto. No fim, os três foram ajudar.',
      'Althea tirou a bolsa, a capa e o que prendia o cabelo. Por baixo, camisa e calça marrons bem surradas, e uma peça melhor, com bordadinhos, provavelmente de onde aprendeu parte da profissão.',
      'O trabalho era recolher a seiva das árvores. Lance mostrou o processo: identificar a árvore boa e o ponto certo do corte, como quem sangra uma seringueira, sem matar a planta.',
      'Cada um achou seu jeito de aprender. Uller conhece árvore pelo lado dos animais, onde eles vivem e de que cascas gostam, então agachava, olhava o que tinha caído no chão, procurava as marcas de cortes antigos e testava com a faca se o corte novo tinha o mesmo estilo. Se não tivesse, pedia para Kelvis ajustar a ponta da lâmina. Althea preferiu ver Lance fazer, passo a passo. Ela passou por muitos lugares e acompanhou muitos processos, e tem olhar de cirurgiã de campo: depois de ver onde marcar, reconheceria o ponto em qualquer outra árvore. Kelvis olhou para cima. O corvo pulava de galho em galho seguindo o grupo, e a ave sabe qual árvore está boa e qual está seca. Com a ajuda dela, ele achou as saudáveis.',
      'Enquanto os adultos trabalhavam, as crianças tramavam alguma coisa. Kelvis percebeu, sussurrou para Althea e Uller e declarou: "Duvido que essas crianças consigam me pegar." Prendeu no cinto um pedaço de cristal que tinha removido de alguma serraria, encostou numa árvore e fechou os olhos, fingindo dormir. A gralha avisaria. Quando as crianças se aproximaram, a ave desceu e bicou a mão dele. Kelvis pulou e prendeu as três num abraço só, e se alguma tentasse fugir, Rudolph chegava por trás latindo.',
      'Soltas as crianças, Althea tratou de entreter a turma para o resto terminar o trabalho: contou a história de uma pessoa de amuleto que andava pelas estradas ajudando os necessitados. As crianças ficaram meladas, cheias de penas, e alguém jogou elas num monte de folhas secas. Althea pediu para não atrapalharem e prometeu que depois poderiam brincar bastante, até Rudolph ficar sem energia. Em algum momento dessa brincadeira, as crianças pintaram o cachorro de vermelho.',
      'Mais tarde, Kelvis ficou distante e pensativo. Avisou que não ajudaria muito com aquelas coisas, mas que, precisando de força para carregar, era só chamar. Sentou num cantinho e desenrolou o pano vermelho que guarda na carroça. Dentro só tinha a lâmina de uma lança, sem cabo. Kelvis olhava para ela, viajando.',
      'Althea tinha notado que algumas coisas andavam mexendo com ele, e disse isso, pedindo desculpas se estivesse perturbando. Eram lembranças de um passado não muito distante, ele respondeu. Mostrou a lâmina, toda detalhada, e comentou que talvez os mesmos artesãos tivessem feito aquilo e outra peça que o grupo conhecia, embora não necessariamente do mesmo material.',
      '"Isso é uma herança", ele disse. "Pertenceu ao meu pai." E ao pai do pai dele, e ao pai antes dele. Nenhum deles sabia de onde a lança veio, e provavelmente ninguém sabe. Quem fez já morreu há muito tempo. Kelvis gosta de pensar que a resposta está em algum lugar. Depois conversariam mais. Ele guardou a lâmina e foi ajudar no trabalho, um jogando os ingredientes que o outro pedia, Althea seguindo a receita de Lance com a lógica de cirurgiã de campo, Uller ajudando como podia.',
    ],
  },
  {
    n: 4,
    title: 'Despedida e estrada outra vez',
    art: '/assets/asset-23.webp',
    alt: 'Viajantes de mochila seguindo pela mata fechada e cheia de névoa, de volta à estrada',
    paras: [
      'Foram dias trabalhando com os Tubroot, e a despedida teve cara de família. Althea agradeceu e disse que as crianças eram adoráveis. Uller pediu perdão por qualquer vacilo, explicou que o rosto estava doendo e deixou registrada a queixa: "Suas crianças pintaram meu cachorro de vermelho." Tudo bem, muito obrigado.',
      'Antes de ir, Althea deixou recomendações para a esposa de Lance: tomar o chá de que ela tinha falado. E plantou uma mudinha atrás da casa. Lance agradeceu, e ela respondeu que não era santa coisa nenhuma, era só para ajudar naquele momento. A esposa tinha comentado que queria aumentar a família.',
      'Os jarros de seiva foram para a carroça de Kelvis. Lá na frente, ele conversava com Jade, uma das crianças. Os outros não ouviram o que foi dito. Ele voltou um pouco triste, pegou as coisas e a viagem seguiu.',
      'No caminho, Kelvis lamentou que a manutenção não tinha ficado boa. Althea disse que as crianças gostaram dele, que ele tem jeito para criança, meio maluco, mas tem, e perguntou se ele estava bem. Ele disse que sim, que na cidade, com mais calma e menos crianças, talvez fosse mais fácil. Mas era sempre bom estar perto de uma família tão grande.',
      'A viagem de volta foi tranquila, por caminho já conhecido. Nos Vales, havia centenas de anos que nada de mau acontecia, e viajar por ali era seguro. Era o fim de uma manhã de primavera quando avistaram Corvale no alto da colina, casinhas pequenas com fumacinha subindo, e ao redor deles só o campo dourado de cevada, o sol aparecendo atrás das nuvens e passarinhos cantando.',
      'Foi do meio da cevada que veio uma risada. Willow, menina conhecida do grupo, pulava e brincava na beira do campo. Acenou para eles de longe, eles responderam, e ela voltou a brincar. Então os pássaros pararam de cantar.',
      'Willow gritou de medo, apontando para algo se mexendo entre os talos, perto dela. A figura que se levantou parecia um soldado, de armadura, mas a pele era preta e ressecada, pele de morto, com as costelas projetadas para fora. Carregava uma arma longa e enferrujada, de um tipo que nenhum deles conhecia, e pingava lodo, coberta de musgo e plantas de água. Cortando a cevada com a arma, avançou aos tropeços em direção à menina e levantou a lâmina para golpeá-la.',
      'E foi aí que a sessão terminou.',
    ],
  },
];

/* Episódios do diário e a numeração das páginas: cada folha de conteúdo
   (imagem de abertura, texto, fechamento) conta uma página, esquerda e
   direita separadas; capa e contracapa não têm número. A numeração
   NUNCA reseta entre episódios: pageOffset é quantas páginas vieram
   antes do episódio, e a primeira página dele é pageOffset + 1.
   O Ep. 01 começa na página 1 e, na paginação atual, termina na 22
   (11 aberturas). O Ep. 02 entra com pageOffset:22 e começa na 23,
   seguindo daí infinitamente. Se o Ep. 01 ganhar ou perder páginas,
   atualizar o pageOffset do episódio seguinte. */
export const DIARY_EPISODES: Episodio[] = [
  { n: 1, title: 'Três viajantes a caminho da seiva', pageOffset: 0, chapters: CHAPTERS },
];

/* Momentos marcantes: fora do diário por enquanto (Felipe, 12/12/2026);
   os dados ficam guardados aqui para a seção voltar depois */
export const MOMENTOS: [string, string][] = [
  [
    'O galho e o cachorro grande',
    'Rudolph corre para brincar com o bastão de Althea. Ela arranca um pedaço do galho e sacode para ele, já chamando pelo nome.',
  ],
  [
    'O mapa virado',
    'Uller gira o mapa para olhar; Althea vira de volta. Logo depois ele pede o papel para o livro de receitas.',
  ],
  [
    'A apresentação de Rudolph',
    '“Esse aqui é o Rudolph, ele é o meu melhor amigo”, mão na cabeça do cachorro.',
  ],
  [
    'O corvo que se ajuda',
    'Kelvis joga carne seca para o corvo pegar no ar. Os dois só se ajudam, e a ave às vezes acorda ele sem precisar.',
  ],
  [
    'A faca sem cabo',
    'Kelvis pede a faca de Uller, encontra uma lâmina quase sem cabo e oferece um cabo extra da carroça.',
  ],
  ['O ovo que ninguém come', 'Caldo com um ovo cozido boiando. Kelvis come tudo, menos o ovo.'],
  [
    'A luta contra o próprio organismo',
    'Kelvis volta pálido do riacho. Althea faz chá de boldo e serve na caneca de chifre dele.',
  ],
  [
    'A armadilha do cristal',
    'Kelvis finge dormir encostado na árvore, a gralha avisa com uma bicada e ele captura as três crianças num abraço só.',
  ],
  [
    'O cachorro pintado de vermelho',
    'Na despedida, Uller registra a queixa: “suas crianças pintaram meu cachorro de vermelho”.',
  ],
  [
    'A lança herdada',
    'A lâmina sem cabo guardada no pano vermelho. “Isso é uma herança. Pertenceu ao meu pai.”',
  ],
  ['A conversa com Jade', 'Na saída, Kelvis conversa a sós com Jade e volta um pouco triste.'],
];

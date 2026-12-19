// Corações de Corvale — lógica do site (convertida da casca aprovada).
// Conteúdo editável fica em src/data/. Não colocar texto de campanha aqui.
import './style.css';
import { PageFlip } from 'page-flip';
import { HEROES } from './data/personagens';
import { DIARY_EPISODES } from './data/episodios';
import { NPC_DATA, TYPE_LABEL } from './data/npcs';
import { LUGARES } from './data/lugares';
import { cabecalhoEpisodio, emAberturas } from './paginas';

function elemento(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error('Elemento não encontrado: #' + id);
  return el;
}
const MOVIMENTO_REDUZIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEMPO_VIRADA_MS = 3000; // virada automática lenta e suave; arrastar segue no ritmo da mão
const TEMPO_VIRADA_REDUZIDA_MS = 200;
const LARGURA_MAX_RETRATO_PX = 760;
const ORNAMENTO =
  '<svg viewBox="0 0 44 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="16" y="3" width="12" height="12" transform="rotate(45 22 9)"/><circle cx="22" cy="9" r="2.2" fill="currentColor" stroke="none"/><path d="M0 9h12M32 9h12"/></svg>';

interface Abertura {
  name: string;
  posName?: string;
  leftLabel?: string;
  rightLabel?: string;
  left: string;
  right: string;
}
interface LinhaCronica {
  text: string;
  para: number;
  first: boolean;
  last: boolean;
}
interface PaginaDiario {
  kind: 'image' | 'text';
  name: string;
  posName: string;
  label: string;
  epTitle: string;
  art?: string;
  alt?: string;
  kicker?: string;
  title?: string;
  head?: string;
  body?: string;
  first?: boolean;
  end?: boolean;
  num?: number;
}

/* lugares renderizados dos dados (src/data/lugares.ts) */
(function renderizarLugares() {
  const box = document.querySelector('.places');
  if (!box) return;
  box.innerHTML = LUGARES.map(function (p) {
    return (
      '<article class="' +
      p.classe +
      '"><div class="place-img' +
      (p.focoRio ? ' focus-river' : '') +
      '"><img src="' +
      p.img +
      '" alt="' +
      p.alt +
      '" loading="lazy"><div class="veil"></div><span class="visited">' +
      p.selo +
      '</span><h3>' +
      p.titulo +
      '</h3></div><div class="place-body">' +
      p.paras
        .map(function (t) {
          return '<p>' + t + '</p>';
        })
        .join('') +
      '</div></article>'
    );
  }).join('');
})();

/* ============ montagem das folhas ============ */
function coverHTML(title: string, sub: string, back: boolean): string {
  return (
    '<div class="cover' +
    (back ? ' back' : '') +
    '">' +
    '<img class="emblem" draggable="false" src="/assets/asset-08.webp" alt="Logo do canal Dados Críticos">' +
    '<h3>' +
    title +
    '</h3><p class="cover-sub">' +
    sub +
    '</p>' +
    (back ? '' : '<p class="cover-open">Toque para abrir</p>') +
    '</div>'
  );
}
function heroSpreads(): Abertura[] {
  return HEROES.map(function (h, i) {
    const left =
      '<div class="pg-art">' +
      '<div class="class-row"><img draggable="false" src="' +
      h.icon +
      '" alt=""><span>' +
      h.role +
      '</span></div>' +
      '<img class="hero-art" draggable="false" src="' +
      h.art +
      '" alt="' +
      h.alt +
      '">' +
      '<p class="art-cap">' +
      h.caption +
      '</p></div>';
    const tags = h.tags
      .map(function (t) {
        return '<span class="tag">' + t + '</span>';
      })
      .join('');
    const objs = h.objetivos
      .map(function (o) {
        return '<li>' + o + '</li>';
      })
      .join('');
    const right =
      '<div class="pg">' +
      '<p class="pg-head">A comitiva · Folha ' +
      (i + 1) +
      ' de 3</p>' +
      '<h3>' +
      h.name +
      '</h3><p class="epithet">' +
      h.epithet +
      '</p>' +
      '<div class="tags">' +
      tags +
      '</div>' +
      '<p>' +
      h.conceito +
      '</p>' +
      '<h4>O que procura</h4><ul>' +
      objs +
      '</ul>' +
      '<p class="hand-note">' +
      h.nota +
      '</p>' +
      '<span class="pg-num">' +
      (i + 1) +
      '</span></div>';
    return {
      name: h.name,
      leftLabel: h.name + ' · arte',
      rightLabel: h.name,
      left: left,
      right: right,
    };
  });
}
/* Paginação do diário: a imagem aparece só na abertura do capítulo
   (esquerda, com "Capítulo N" e o título; texto à direita). A continuação
   é caderno normal dos dois lados. O texto do capítulo é distribuído de
   forma equilibrada pelas páginas que ele ocupa, para nenhuma página de
   continuação ficar quase em branco no fim do capítulo. Parágrafo parte
   entre páginas sem problema.
   Capacidade calibrada para o livro no tamanho atual do overlay: a folha
   tem ~20,6 linhas úteis (altura 154cqw, margens de 8cqw, cabeçalho de
   ~6,3cqw, linha de 6,4cqw). A quebra é simulada linha a linha a ~45
   caracteres por linha (a largura real da Labrada na coluna de 82cqw,
   já contando o desperdício da quebra por palavras e a capitular das
   três primeiras linhas), com margem de parágrafo de 0,4 linha e teto
   de 19,2 linhas simuladas por página: página cheia sem vazar nem
   cortar, no desktop e no celular, onde a fonte escala com a folha.
   O teto fica abaixo das ~20,6 linhas úteis porque o deslocamento de
   viúva/órfã pode empurrar uma página um pouco acima da cota média;
   com 19,2, nenhuma página do Ep. 01 passa de 18,8 linhas simuladas.
   Viúva (última linha do parágrafo sozinha no topo) e órfã (primeira
   linha sozinha no rodapé) são evitadas deslocando uma linha.
   Sem prancha de fechamento: as páginas correm em fluxo contínuo e são
   pareadas em aberturas na ordem em que vêm. Se um capítulo termina na
   página esquerda, a imagem de abertura do capítulo seguinte cai na
   direita da mesma abertura, de frente para o fim do anterior. Imagem
   só na abertura de capítulo, nenhuma página de enchimento. */
function chapterPages(paras: string[]): string[][] {
  const CAP = 19.2,
    CPL = 45,
    DROP_CPL = 37,
    PARA_GAP = 0.4;
  /* quebra o capítulo em linhas simuladas, marcando início/fim de parágrafo */
  const lines: LinhaCronica[] = [];
  paras.forEach(function (p, pi) {
    const words = p.split(' ');
    let cur = '';
    const paraLines: string[] = [];
    words.forEach(function (word) {
      const limit = pi === 0 && lines.length + paraLines.length < 3 ? DROP_CPL : CPL;
      if (cur && cur.length + 1 + word.length > limit) {
        paraLines.push(cur);
        cur = word;
      } else {
        cur = cur ? cur + ' ' + word : word;
      }
    });
    if (cur) paraLines.push(cur);
    paraLines.forEach(function (t, i) {
      lines.push({ text: t, para: pi, first: i === 0, last: i === paraLines.length - 1 });
    });
  });
  function eff(page: LinhaCronica[]): number {
    return page.reduce(function (a, l, i) {
      return a + 1 + (l.first && i > 0 ? PARA_GAP : 0);
    }, 0);
  }
  /* distribui as linhas de forma equilibrada: o capítulo ocupa o número
     de páginas que o teto exige, e cada página recebe uma cota parecida
     (total / páginas), em vez de encher as primeiras e deixar a última
     quase em branco */
  const total = lines.reduce(function (a, l, i) {
    return a + 1 + (l.first && i > 0 ? PARA_GAP : 0);
  }, 0);
  const count = Math.max(1, Math.ceil(total / CAP));
  const target = total / count;
  const pages: LinhaCronica[][] = [];
  let cur: LinhaCronica[] = [];
  let used = 0;
  lines.forEach(function (line) {
    let gap = line.first && cur.length ? PARA_GAP : 0;
    /* página na cota: fecha antes desta linha, salvo se ela é a última
       do parágrafo (viúva no topo da página seguinte) */
    if (cur.length && pages.length < count - 1 && used >= target && !(line.last && !line.first)) {
      pages.push(cur);
      cur = [];
      used = 0;
      gap = 0;
    }
    cur.push(line);
    used += gap + 1;
    /* órfã: a página fecha na cota com a primeira linha de um parágrafo
       que continua; ela desce para abrir a página seguinte */
    if (pages.length < count - 1 && used >= target && line.first && !line.last && cur.length > 1) {
      pages.push(cur.slice(0, -1));
      cur = [line];
      used = 1;
    }
  });
  if (cur.length) pages.push(cur);
  /* viúva: a página abre com a última linha de um parágrafo. Se a página
     seguinte tem folga, uma linha desce para acompanhá-la; senão a viúva
     sobe e fecha o parágrafo na página anterior */
  for (let pi = 1; pi < pages.length; pi++) {
    const first = pages[pi][0],
      prev = pages[pi - 1];
    if (
      first.last &&
      !first.first &&
      prev.length > 2 &&
      prev[prev.length - 1].para === first.para
    ) {
      if (eff(pages[pi]) + 1 <= CAP) pages[pi].unshift(prev.pop()!);
      else {
        prev.push(pages[pi].shift()!);
      }
    }
  }
  return pages
    .filter(function (page) {
      return page.length;
    })
    .map(function (page) {
      const out: string[] = [];
      let buf = '';
      let bufPara = -1;
      page.forEach(function (l) {
        if (l.para !== bufPara && buf) {
          out.push(buf);
          buf = '';
        }
        bufPara = l.para;
        buf = buf ? buf + ' ' + l.text : l.text;
      });
      if (buf) out.push(buf);
      return out;
    });
}
function sceneLeft(art: string, alt: string, kicker: string, title: string, side: string): string {
  return (
    '<div class="pg-scene' +
    (side === 'right' ? ' scene-right' : '') +
    '"><img draggable="false" src="' +
    art +
    '" alt="' +
    alt +
    '">' +
    '<div class="scene-veil"></div><div class="scene-title">' +
    '<p class="cap-kicker">' +
    kicker +
    '</p><h3>' +
    title +
    '</h3></div></div>'
  );
}
function diarySpreads(): Abertura[] {
  /* monta a sequência de páginas do diário em fluxo contínuo: imagem de
     abertura do capítulo, páginas de texto cheias, próximo capítulo.
     Depois pareia em aberturas (esquerda/direita) na ordem, sem prancha
     de fechamento nem página em branco. A margem do lado da lombada e o
     indicador seguem a posição real de cada página na abertura.
     Numeração: sequencial por folha de conteúdo, a partir do
     pageOffset do episódio, sem resetar entre episódios */
  const pages: PaginaDiario[] = [];
  DIARY_EPISODES.forEach(function (ep) {
    ep.chapters.forEach(function (ch) {
      const name = 'Capítulo ' + ch.n;
      pages.push({
        kind: 'image',
        name: name,
        posName: name,
        label: name + ' · ilustração',
        epTitle: ep.title,
        art: ch.art,
        alt: ch.alt,
        kicker: name,
        title: ch.title,
      });
      const bodies = chapterPages(ch.paras).map(function (paras) {
        return paras
          .map(function (p) {
            return '<p>' + p + '</p>';
          })
          .join('');
      });
      bodies.forEach(function (body, i) {
        pages.push({
          kind: 'text',
          name: name,
          posName: name,
          label: name,
          epTitle: ep.title,
          head: cabecalhoEpisodio(ep.n, name),
          body: body,
          first: i === 0,
          end: i === bodies.length - 1,
        });
      });
    });
  });
  /* número de cada página: offset do primeiro episódio + posição na
     sequência; episódio novo continua de onde o anterior terminou */
  const firstPage = DIARY_EPISODES[0].pageOffset + 1;
  pages.forEach(function (page, i) {
    page.num = firstPage + i;
  });
  function foot(page: PaginaDiario, side: string): string {
    return (
      '<div class="pg-foot foot-' +
      side +
      '" aria-hidden="true">' +
      '<span class="foot-rule"></span>' +
      '<span class="foot-title">' +
      page.epTitle +
      '</span>' +
      '<span class="foot-sep">|</span>' +
      '<span class="foot-num">' +
      page.num +
      '</span></div>'
    );
  }
  function render(page: PaginaDiario, side: string): string {
    if (page.kind === 'image')
      return sceneLeft(page.art!, page.alt!, page.kicker!, page.title!, side).replace(
        /<\/div>$/,
        foot(page, side) + '</div>',
      );
    const cls = 'pg pg-diary' + (side === 'left' ? ' pg-left' : '') + (page.first ? ' drop' : '');
    return (
      '<div class="' +
      cls +
      '">' +
      '<p class="pg-head">' +
      page.head +
      '</p>' +
      page.body +
      (page.end ? '<div class="chap-end" aria-hidden="true">' + ORNAMENTO + '</div>' : '') +
      foot(page, side) +
      '</div>'
    );
  }
  return emAberturas(pages).map(function ([left, right]) {
    /* o indicador nomeia a abertura pelo capítulo que abre nela: se a
       imagem de um capítulo cai à direita, é ele que dá o nome */
    const named = right?.kind === 'image' ? right : left;
    return {
      name: named.name,
      posName: named.posName,
      leftLabel: left.label,
      rightLabel: right ? right.label : 'Fim do diário',
      left: render(left, 'left'),
      /* total ímpar: folha em branco fecha a última abertura */
      right: right ? render(right, 'right') : '<div class="pg pg-diary"></div>',
    };
  });
}

/* ============ motor do livro: StPageFlip (page-flip 2.0.7 via npm) ============
   Cada abertura vira duas folhas sequenciais: capa dura, esquerda, direita,
   esquerda, direita..., contracapa dura. Em paisagem a biblioteca mostra a
   abertura; em retrato, uma folha por vez. A inicialização é preguiçosa
   porque a biblioteca mede o contêiner: livro em área oculta nasce errado. */
interface OpcoesLivro {
  width: number;
  height: number;
  minWidth: number;
  onSpread?: (idx: number) => void;
}
interface MetaFolha {
  kind: string;
  label: string;
  spread?: number;
  side?: string;
}
class FlipBook {
  el: HTMLElement;
  spreads: Abertura[];
  opts: OpcoesLivro;
  onSpread: (idx: number) => void;
  pf: PageFlip | null = null;
  current = 0;
  state = 'read';
  pendingPage: number | null = null;
  pendingRefresh = false;
  lastSize: [number, number] | null = null;
  meta: MetaFolha[] = [];
  pageEls!: NodeListOf<HTMLElement>;
  prevBtn!: HTMLButtonElement;
  nextBtn!: HTMLButtonElement;
  pos!: HTMLElement;
  constructor(
    el: HTMLElement,
    controlsEl: HTMLElement,
    spreads: Abertura[],
    coverTitle: string,
    coverSub: string,
    opts: OpcoesLivro,
  ) {
    this.el = el;
    this.spreads = spreads;
    this.opts = opts;
    this.onSpread = opts.onSpread ?? (() => {});

    /* monta as folhas: capa e contracapa duras, miolo macio */
    this.meta = [{ kind: 'cover', label: 'Capa' }];
    let html =
      '<div class="pf-page" data-density="hard">' +
      coverHTML(coverTitle, coverSub, false) +
      '</div>';
    spreads.forEach((sp, i) => {
      html += '<div class="pf-page">' + sp.left + '</div>';
      html += '<div class="pf-page">' + sp.right + '</div>';
      this.meta.push({ kind: 'spread', spread: i, side: 'left', label: sp.leftLabel || sp.name });
      this.meta.push({ kind: 'spread', spread: i, side: 'right', label: sp.rightLabel || sp.name });
    });
    html +=
      '<div class="pf-page" data-density="hard">' +
      coverHTML(coverTitle, coverSub, true) +
      '</div>';
    this.meta.push({ kind: 'back', label: 'Contracapa' });
    el.innerHTML = html;
    this.pageEls = el.querySelectorAll('.pf-page');

    controlsEl.innerHTML =
      '<button class="book-btn prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 5l-7 7 7 7"/></svg><span></span></button>' +
      '<span class="book-pos" aria-live="polite"></span>' +
      '<button class="book-btn next"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5l7 7-7 7"/></svg></button>';
    this.prevBtn = controlsEl.querySelector<HTMLButtonElement>('.prev')!;
    this.nextBtn = controlsEl.querySelector<HTMLButtonElement>('.next')!;
    this.pos = controlsEl.querySelector<HTMLElement>('.book-pos')!;
    this.prevBtn.addEventListener('click', () => {
      this.prev();
    });
    this.nextBtn.addEventListener('click', () => {
      this.next();
    });
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        this.next();
      }
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        this.prev();
      }
    });
    el.addEventListener('pointerdown', () => {
      if (document.activeElement !== el) el.focus({ preventScroll: true });
    });
    /* clique repetido no meio da virada automática: a biblioteca encerraria a
     animação na hora e começaria outra (o glitch de pular folha e piscar a
     sombra). Durante a virada, o toque/clique na página é ignorado; o
     arrastar do canto parte do estado de leitura e não é afetado. */
    ['mousedown', 'touchstart'].forEach((type) => {
      el.addEventListener(
        type,
        (ev) => {
          if (this.busy()) ev.stopPropagation();
        },
        true,
      );
    });
    /* A biblioteca só recalcula o tamanho da folha no resize da janela.
     Se o contêiner mudar por outro caminho (overlay assentando na
     primeira abertura, barra de rolagem, fonte que chega, painel que
     redimensiona sem resize), a folha ficaria presa na medida antiga,
     pequena dentro do quadro. O observador recalcula a cada mudança
     real de tamanho do livro, adiando para o fim da virada se preciso. */
    if (window.ResizeObserver) {
      new ResizeObserver((entries) => {
        const r = entries[0].contentRect;
        if (r.width < 10 || r.height < 10) return; /* área oculta */
        if (
          this.lastSize &&
          Math.abs(r.width - this.lastSize[0]) < 1 &&
          Math.abs(r.height - this.lastSize[1]) < 1
        )
          return;
        this.lastSize = [r.width, r.height];
        if (this.pf) this.refresh();
      }).observe(el);
    }
    this.sync();
  }
  ensureInit() {
    if (this.pf) return true;
    if (!PageFlip) return false;
    if (this.el.offsetWidth < 10) return false; /* área oculta: espera ficar visível */
    const o = this.opts;
    this.pf = new PageFlip(this.el, {
      width: o.width,
      height: o.height,
      size: 'stretch',
      minWidth: o.minWidth,
      maxWidth: o.width,
      minHeight: 300,
      maxHeight: o.height,
      showCover: true,
      usePortrait: true,
      drawShadow: true,
      maxShadowOpacity: 0.6,
      flippingTime: MOVIMENTO_REDUZIDO ? TEMPO_VIRADA_REDUZIDA_MS : TEMPO_VIRADA_MS,
      showPageCorners: !MOVIMENTO_REDUZIDO,
      mobileScrollSupport: true,
      swipeDistance: 30,
      clickEventForward: true,
      useMouseEvents: true,
      disableFlipByClick: false,
      startZIndex: 0,
    });
    this.pf.on('flip', (e) => {
      this.current = e.data;
      this.sync();
    });
    this.pf.on('changeOrientation', (mode) => {
      this.el.classList.toggle('is-portrait', mode === 'portrait');
      this.sync();
    });
    this.pf.on('changeState', (e) => {
      this.state = e.data;
      this.sync(); /* trava os controles durante a virada e solta ao fim */
      if (this.state === 'read' && this.pendingRefresh) {
        this.pendingRefresh = false;
        this.refresh();
      }
    });
    this.pf.loadFromHTML(this.pageEls);
    this.el.classList.add('pf-ready');
    this.el.classList.toggle('is-portrait', this.pf!.getOrientation() === 'portrait');
    this.current = this.pf!.getCurrentPageIndex();
    this.sync();
    if (this.pendingPage !== null) {
      const target = this.pendingPage;
      this.pendingPage = null;
      this.jumpToPage(target);
    }
    return true;
  }
  /* recalcula tamanho/orientação ao voltar a ficar visível ou quando o
   contêiner muda de tamanho; no meio da virada, espera a folha pousar */
  refresh() {
    if (!this.ensureInit()) return;
    if (this.el.offsetWidth < 10) return;
    if (this.state !== 'read') {
      this.pendingRefresh = true;
      return;
    }
    this.pf!.update();
    this.current = this.pf!.getCurrentPageIndex();
    this.el.classList.toggle('is-portrait', this.pf!.getOrientation() === 'portrait');
    this.sync();
  }
  /* virando (automático) ou assentando depois de soltar o canto arrastado:
   nenhum comando novo entra até a folha pousar */
  busy() {
    return this.state === 'flipping' || this.state === 'user_fold';
  }
  orientation() {
    return this.pf
      ? this.pf!.getOrientation()
      : window.innerWidth <= LARGURA_MAX_RETRATO_PX
        ? 'portrait'
        : 'landscape';
  }
  sync() {
    const idx = this.current,
      total = this.meta.length;
    const meta = this.meta[idx] || this.meta[0];
    const portrait = this.orientation() === 'portrait';
    this.prevBtn.disabled = idx <= 0;
    this.nextBtn.disabled = idx >= total - 1;
    /* aria-disabled em vez de disabled: trava sem tirar o foco do botão */
    const busy = this.busy();
    [this.prevBtn, this.nextBtn].forEach((btn) => {
      if (busy) btn.setAttribute('aria-disabled', 'true');
      else btn.removeAttribute('aria-disabled');
    });
    this.prevBtn.querySelector('span')!.textContent =
      idx === 1 ? 'Fechar o livro' : 'Folha anterior';
    const lastSpread = meta.kind === 'spread' && meta.spread === this.spreads.length - 1;
    this.nextBtn.querySelector('span')!.textContent =
      idx === 0
        ? 'Abrir o livro'
        : idx >= total - 2 || (!portrait && lastSpread)
          ? 'Fechar o livro'
          : 'Virar a folha';
    if (meta.kind === 'cover') this.pos.textContent = 'Capa';
    else if (meta.kind === 'back') this.pos.textContent = 'Contracapa';
    else if (portrait) this.pos.textContent = meta.label;
    else
      this.pos.textContent =
        (this.spreads[meta.spread!].posName || this.spreads[meta.spread!].name) +
        ' · ' +
        (meta.spread! + 1) +
        '/' +
        this.spreads.length;
    this.onSpread(meta.kind === 'spread' ? meta.spread! : -1);
  }
  next() {
    if (!this.ensureInit() || this.busy()) return; /* clique repetido não enfileira */
    if (this.current < this.meta.length - 1) this.pf!.flipNext('bottom');
  }
  prev() {
    if (!this.ensureInit() || this.busy()) return;
    if (this.current > 0) this.pf!.flipPrev('bottom');
  }
  flipToPage(page: number) {
    page = Math.max(0, Math.min(this.meta.length - 1, page));
    if (!this.pf) {
      this.pendingPage = page;
      this.ensureInit();
      return;
    }
    if (page === this.current) return;
    /* em paisagem, a página esquerda e a direita são a mesma abertura */
    if (this.orientation() === 'landscape') {
      const cur = this.meta[this.current],
        dst = this.meta[page];
      if (cur.kind === 'spread' && dst.kind === 'spread' && cur.spread === dst.spread) return;
    }
    if (this.busy()) return; /* aba clicada no meio da virada é ignorada, não enfileirada */
    if (MOVIMENTO_REDUZIDO) this.pf!.turnToPage(page);
    else this.pf!.flip(page, 'bottom');
  }
  /* abre direto numa abertura (aba do herói, retrato da comitiva) */
  goToSpread(spreadIdx: number) {
    this.flipToPage(1 + spreadIdx * 2);
  }
  /* salto instantâneo, sem virada animada: o diário já nasce aberto no
   capítulo 1, sem passar pela capa fechada */
  jumpToPage(page: number) {
    page = Math.max(0, Math.min(this.meta.length - 1, page));
    if (!this.pf) {
      this.pendingPage = page;
      this.ensureInit();
      return;
    }
    this.pf!.turnToPage(page);
    this.current = this.pf!.getCurrentPageIndex();
    this.sync();
  }
}

/* ============ navegação entre áreas ============ */
const VIEWS = ['inicio', 'personagens', 'campanha', 'mundo', 'npcs'];
let currentView = 'inicio';
const navIndicator = elemento('nav-indicator');
const navButtons = document.querySelectorAll<HTMLElement>('nav button[data-goto]');
interface TransicaoNav {
  outEl: HTMLElement;
  anims: Animation[];
  timer: ReturnType<typeof setTimeout>;
}
let navTransition: TransicaoNav | null = null;

function moveIndicator(view: string, animate: boolean): void {
  const btn = [...navButtons].find((b) => b.getAttribute('data-goto') === view);
  if (!btn || !navIndicator) return;
  if (!animate) navIndicator.classList.add('no-trans');
  navIndicator.style.width = btn.offsetWidth + 'px';
  navIndicator.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
  navIndicator.classList.add('ready');
  if (!animate) {
    void navIndicator.offsetWidth;
    navIndicator.classList.remove('no-trans');
  }
}
function scrollTopInstant() {
  /* behavior:'auto' herdaria o scroll-behavior:smooth do html; força o salto */
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.style.scrollBehavior = prev;
}
function setActiveNav(view: string): void {
  navButtons.forEach(function (b) {
    const on = b.getAttribute('data-goto') === view;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
}
function finishNavTransition() {
  if (!navTransition) return;
  const t = navTransition;
  navTransition = null;
  clearTimeout(t.timer);
  t.anims.forEach(function (a) {
    try {
      a.cancel();
    } catch {
      /* animação já encerrada */
    }
  });
  t.outEl.classList.remove('view-leaving', 'active');
  t.outEl.removeAttribute('style');
}
function goto(view: string | null, keepScroll?: boolean, fromHistory?: boolean): void {
  if (!view || VIEWS.indexOf(view) < 0) view = 'inicio';
  /* overlay aberto não sobrevive à troca de área (o Voltar também passa por aqui) */
  if (diaryOpen) closeDiary(true);
  if (mapOpen) closeMap();
  if (npcOpen) closeNpc();
  const firstLoad = keepScroll === true;
  /* clique rápido durante uma troca: encerra a anterior na hora, sem travar */
  finishNavTransition();
  if (view === currentView && !firstLoad) {
    setActiveNav(view);
    moveIndicator(view, true);
    window.scrollTo({ top: 0, behavior: MOVIMENTO_REDUZIDO ? 'auto' : 'smooth' });
    return;
  }
  const outEl = elemento('view-' + currentView);
  const inEl = elemento('view-' + view);
  currentView = view;
  setActiveNav(view);
  moveIndicator(view, !firstLoad);
  /* cada troca de área vira uma entrada no histórico, para o Voltar funcionar */
  if (firstLoad) history.replaceState(null, '', '#' + view);
  else if (!fromHistory) history.pushState(null, '', '#' + view);

  if (firstLoad || MOVIMENTO_REDUZIDO || !outEl || !inEl || !inEl.animate) {
    VIEWS.forEach(function (v) {
      elemento('view-' + v).classList.toggle('active', v === view);
    });
    if (!firstLoad) scrollTopInstant();
    requestAnimationFrame(function () {
      observeReveals();
      updateTimeline();
      refreshBooks(view);
    });
    return;
  }

  /* crossfade sem piscada: a área que sai fica fixa no lugar exato onde
     estava na tela, desvanecendo sobre a que entra já no topo */
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const rect = outEl.getBoundingClientRect();
  const headerH = document.querySelector<HTMLElement>('header')!.offsetHeight;
  inEl.classList.add('active');
  outEl.classList.remove('active');
  outEl.classList.add('view-leaving');
  outEl.style.top = headerH + 'px';
  outEl.style.left = rect.left + 'px';
  outEl.style.right = 'auto';
  outEl.style.width = rect.width + 'px';
  outEl.style.height = Math.max(window.innerHeight - headerH, 0) + 'px';
  outEl.style.transform = 'translateY(' + -scrollY + 'px)';
  scrollTopInstant();

  const DUR = 440,
    EASE = 'cubic-bezier(.22,.61,.21,1)';
  const outAnim = outEl.animate(
    [
      { opacity: 1, transform: 'translateY(' + -scrollY + 'px)' },
      { opacity: 0, transform: 'translateY(' + (-scrollY - 12) + 'px)' },
    ],
    { duration: DUR, easing: EASE, fill: 'forwards' },
  );
  const inAnim = inEl.animate(
    [
      { opacity: 1, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'translateY(0px)' },
    ],
    { duration: DUR, easing: EASE },
  );
  navTransition = {
    outEl: outEl,
    anims: [outAnim, inAnim],
    timer: setTimeout(finishNavTransition, DUR + 90),
  };
  if (outAnim.finished && outAnim.finished.then) {
    outAnim.finished.then(
      function () {
        finishNavTransition();
      },
      function () {},
    );
  }
  requestAnimationFrame(function () {
    observeReveals();
    updateTimeline();
    refreshBooks(view);
  });
}
window.addEventListener('popstate', function () {
  goto(window.location.hash.replace('#', ''), false, true);
});
let indicatorResizeTimer: ReturnType<typeof setTimeout> | undefined;
window.addEventListener('resize', function () {
  clearTimeout(indicatorResizeTimer);
  indicatorResizeTimer = setTimeout(function () {
    moveIndicator(currentView, false);
  }, 60);
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    moveIndicator(currentView, false);
  });
}
function scrollToId(id: string | null): void {
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  const headerH = document.querySelector<HTMLElement>('header')!.offsetHeight;
  const y = el.getBoundingClientRect().top + window.scrollY - headerH - 18;
  window.scrollTo({ top: y, behavior: MOVIMENTO_REDUZIDO ? 'auto' : 'smooth' });
}

/* ============ livros ============ */
const heroTabs = document.querySelectorAll<HTMLElement>('[data-hero-tab]');
const heroBook = new FlipBook(
  elemento('hero-book'),
  elemento('hero-controls'),
  heroSpreads(),
  'A Comitiva',
  'Uller, Althea e Kelvis · Corações de Corvale',
  {
    width: 500,
    height: 720,
    minWidth: 350,
    onSpread: function (idx) {
      heroTabs.forEach(function (t, i) {
        t.classList.toggle('active', i === idx);
        t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    },
  },
);
const diaryBook = new FlipBook(
  elemento('diary-book'),
  elemento('diary-controls'),
  diarySpreads(),
  'Diário do Episódio 01',
  'Três viajantes a caminho da seiva · 11 de dezembro de 2026',
  { width: 620, height: 955, minWidth: 330 },
);
/* chamado pela navegação quando uma área fica visível (ver goto) */
function refreshBooks(view: string): void {
  if (view === 'personagens') heroBook.refresh();
  if (view === 'campanha' && diaryOpen) diaryBook.refresh();
}
function openHero(i: number): void {
  goto('personagens');
  setTimeout(
    function () {
      heroBook.goToSpread(i);
    },
    MOVIMENTO_REDUZIDO ? 60 : 480,
  );
}
document.querySelectorAll<HTMLElement>('[data-hero]').forEach(function (b) {
  b.addEventListener('click', function () {
    openHero(parseInt(b.getAttribute('data-hero')!, 10));
  });
});
heroTabs.forEach(function (t) {
  t.addEventListener('click', function () {
    heroBook.goToSpread(parseInt(t.getAttribute('data-hero-tab')!, 10));
  });
});
document.querySelectorAll<HTMLElement>('[data-goto]').forEach(function (b) {
  b.addEventListener('click', function () {
    goto(b.getAttribute('data-goto'));
  });
});
document.querySelectorAll<HTMLElement>('[data-scrollto]').forEach(function (b) {
  b.addEventListener('click', function () {
    scrollToId(b.getAttribute('data-scrollto'));
  });
});

/* ============ diário em tela maior (overlay) ============
   Abre direto no capítulo 1, sem expandir na página nem passar pela capa.
   Fecha no botão Fechar, no clique no fundo e no Esc, voltando à Campanha
   no mesmo ponto de rolagem, com o foco devolvido ao botão que abriu. */
const diaryOverlay = elemento('diary-overlay');
const diaryCloseBtn = elemento('diary-close');
const toggleDiary = elemento('toggle-diary');
let diaryOpen = false;
let diaryCloseTimer: ReturnType<typeof setTimeout> | undefined;
function openDiary() {
  if (diaryOpen) return;
  diaryOpen = true;
  clearTimeout(diaryCloseTimer);
  diaryOverlay.hidden = false;
  document.documentElement.classList.add('diary-lock'); /* trava a rolagem do fundo */
  toggleDiary.setAttribute('aria-expanded', 'true');
  /* mede e posiciona já no capítulo 1 antes do fade, sem piscar a capa */
  diaryBook.refresh();
  diaryBook.jumpToPage(1);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (!diaryOpen) return;
      diaryOverlay.classList.add('open');
      /* mede de novo com o overlay assentado: na primeira abertura o
         contêiner pode ainda estar se acomodando (barra de rolagem do
         fundo saindo, fontes chegando) e a folha nasceria pequena */
      diaryBook.refresh();
    });
  });
  setTimeout(function () {
    if (diaryOpen) diaryBook.refresh();
  }, 380);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (diaryOpen) diaryBook.refresh();
    });
  }
  diaryCloseBtn.focus({ preventScroll: true });
}
function closeDiary(instant: boolean): void {
  if (!diaryOpen) return;
  diaryOpen = false;
  diaryOverlay.classList.remove('open');
  toggleDiary.setAttribute('aria-expanded', 'false');
  clearTimeout(diaryCloseTimer);
  const finish = function () {
    diaryOverlay.hidden = true;
    document.documentElement.classList.remove('diary-lock');
  };
  if (instant) finish();
  else diaryCloseTimer = setTimeout(finish, MOVIMENTO_REDUZIDO ? 30 : 320);
  if (!instant) toggleDiary.focus({ preventScroll: true });
}
toggleDiary.addEventListener('click', openDiary);
diaryCloseBtn.addEventListener('click', function () {
  closeDiary(false);
});
/* clique fora só fecha se o gesto inteiro acontecer no fundo: pressionar
   E soltar fora do painel verde. Arrastar a folha segurando o botão e
   soltar fora do painel não fecha nunca, porque o clique que o navegador
   dispara ao soltar cai no ancestral comum (o overlay) mesmo quando o
   gesto começou dentro do livro. Vale mouse e toque (pointer events) */
let diaryPressOnBackdrop = false,
  diaryReleaseOnBackdrop = false;
diaryOverlay.addEventListener('pointerdown', function (ev) {
  diaryPressOnBackdrop = ev.target === diaryOverlay;
  diaryReleaseOnBackdrop = false;
});
diaryOverlay.addEventListener('pointerup', function (ev) {
  diaryReleaseOnBackdrop = ev.target === diaryOverlay;
});
diaryOverlay.addEventListener('pointercancel', function () {
  diaryPressOnBackdrop = false;
  diaryReleaseOnBackdrop = false;
});
diaryOverlay.addEventListener('click', function (ev) {
  const genuineOutside =
    diaryPressOnBackdrop && diaryReleaseOnBackdrop && ev.target === diaryOverlay;
  diaryPressOnBackdrop = false;
  diaryReleaseOnBackdrop = false;
  if (genuineOutside) closeDiary(false);
});
document.addEventListener('keydown', function (ev) {
  if (!diaryOpen) return;
  if (ev.key === 'Escape') {
    ev.preventDefault();
    closeDiary(false);
    return;
  }
  if (ev.key !== 'Tab') return;
  /* foco preso dentro do overlay enquanto ele estiver aberto */
  const focusables = diaryOverlay.querySelectorAll<HTMLElement>(
    'button:not(:disabled), [tabindex="0"]',
  );
  if (!focusables.length) return;
  const first = focusables[0],
    last = focusables[focusables.length - 1];
  if (ev.shiftKey && document.activeElement === first) {
    ev.preventDefault();
    last.focus();
  } else if (!ev.shiftKey && document.activeElement === last) {
    ev.preventDefault();
    first.focus();
  }
});

/* ============ mapa em tela maior (overlay) ============
   Mesmo padrão do diário: fundo desfocado, abre suave, fecha no Fechar,
   no Esc e no clique fora só quando o gesto inteiro acontece no fundo.
   A imagem abre maior que a tela e o overlay rola para ler os nomes. */
const mapOverlay = elemento('map-overlay');
const mapOpenBtn = elemento('map-open');
const mapCloseBtn = elemento('map-close');
let mapOpen = false;
let mapCloseTimer: ReturnType<typeof setTimeout> | undefined;
function openMap() {
  if (mapOpen) return;
  mapOpen = true;
  clearTimeout(mapCloseTimer);
  mapOverlay.hidden = false;
  mapOverlay.scrollTop = 0;
  document.documentElement.classList.add('map-lock'); /* trava a rolagem do fundo */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (mapOpen) mapOverlay.classList.add('open');
    });
  });
  mapCloseBtn.focus({ preventScroll: true });
}
function closeMap() {
  if (!mapOpen) return;
  mapOpen = false;
  mapOverlay.classList.remove('open');
  clearTimeout(mapCloseTimer);
  mapCloseTimer = setTimeout(
    function () {
      mapOverlay.hidden = true;
      document.documentElement.classList.remove('map-lock');
    },
    MOVIMENTO_REDUZIDO ? 30 : 320,
  );
  mapOpenBtn.focus({ preventScroll: true });
}
mapOpenBtn.addEventListener('click', openMap);
mapCloseBtn.addEventListener('click', closeMap);
/* mesma regra do diário: pressionar dentro e soltar fora não fecha */
let mapPressOnBackdrop = false,
  mapReleaseOnBackdrop = false;
mapOverlay.addEventListener('pointerdown', function (ev) {
  mapPressOnBackdrop = ev.target === mapOverlay;
  mapReleaseOnBackdrop = false;
});
mapOverlay.addEventListener('pointerup', function (ev) {
  mapReleaseOnBackdrop = ev.target === mapOverlay;
});
mapOverlay.addEventListener('pointercancel', function () {
  mapPressOnBackdrop = false;
  mapReleaseOnBackdrop = false;
});
mapOverlay.addEventListener('click', function (ev) {
  const genuineOutside = mapPressOnBackdrop && mapReleaseOnBackdrop && ev.target === mapOverlay;
  mapPressOnBackdrop = false;
  mapReleaseOnBackdrop = false;
  if (genuineOutside) closeMap();
});
document.addEventListener('keydown', function (ev) {
  if (!mapOpen) return;
  if (ev.key === 'Escape') {
    ev.preventDefault();
    closeMap();
    return;
  }
  /* o único foco do overlay é o Fechar: Tab fica nele */
  if (ev.key === 'Tab') {
    ev.preventDefault();
    mapCloseBtn.focus();
  }
});

/* ============ NPC: background e mapa de vinculos (overlay) ============
   Mesmo padrao do diario e do mapa: fundo desfocado, abre suave, fecha
   no Fechar, no Esc e no clique fora so com o gesto inteiro no fundo.
   O grafo mostra so o que o Ep. 01 revelou: linha laranja e ajuda,
   dourada e vinculo, lilas tracejada e misterio. Passar o mouse, focar
   ou tocar num no destaca as ligacoes dele e apaga o resto. */
const npcOverlay = elemento('npc-overlay');
const npcCloseBtn = elemento('npc-close');
const graphBoard = elemento('graph-board');
let npcOpen = false;
let npcCloseTimer: ReturnType<typeof setTimeout> | undefined;
let npcTrigger: HTMLElement | null = null;
let graphPinned: string | null = null;

function renderNpcGraph(data: import('./data/tipos').Npc): void {
  const byId: Record<string, import('./data/tipos').NoGrafo> = {};
  data.nodes.forEach(function (n) {
    byId[n.id] = n;
  });
  let svg =
    '<svg class="graph-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
  let labels = '';
  data.edges.forEach(function (e, i) {
    const a = byId[e.a],
      b = byId[e.b];
    const mx = (a.x + b.x) / 2,
      my = (a.y + b.y) / 2;
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const len = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
    const bend = e.bend || 0;
    const cx = mx + (-dy / len) * bend,
      cy = my + (dx / len) * bend;
    svg +=
      '<path class="graph-edge ' +
      e.type +
      '" data-edge="' +
      i +
      '" vector-effect="non-scaling-stroke" d="M' +
      a.x +
      ' ' +
      a.y +
      ' Q' +
      cx.toFixed(1) +
      ' ' +
      cy.toFixed(1) +
      ' ' +
      b.x +
      ' ' +
      b.y +
      '"/>';
    const lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x + (e.lo ? e.lo[0] : 0);
    const ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y + (e.lo ? e.lo[1] : 0);
    labels +=
      '<span class="graph-edge-label ' +
      e.type +
      '" data-edge-label="' +
      i +
      '" style="left:' +
      lx.toFixed(1) +
      '%;top:' +
      ly.toFixed(1) +
      '%">' +
      e.label +
      '</span>';
  });
  svg += '</svg>';
  const nodes = data.nodes
    .map(function (n) {
      const face = n.img
        ? '<img src="' + n.img + '" alt="" style="object-position:' + (n.pos || '50% 50%') + '">'
        : '<span class="node-initial" aria-hidden="true">' + n.initial + '</span>';
      return (
        '<button type="button" class="graph-node' +
        (n.center ? ' center' : '') +
        '" data-node="' +
        n.id +
        '" style="left:' +
        n.x +
        '%;top:' +
        n.y +
        '%" aria-pressed="false" aria-label="Destacar as ligações de ' +
        n.label +
        '">' +
        '<span class="node-face">' +
        face +
        '</span>' +
        (n.mystery ? '<span class="node-q" aria-hidden="true">?</span>' : '') +
        '<span class="node-name">' +
        n.label +
        '</span></button>'
      );
    })
    .join('');
  graphBoard.innerHTML = svg + labels + nodes;
  graphBoard.classList.remove('has-focus');
  graphPinned = null;

  elemento('graph-links').innerHTML = data.edges
    .map(function (e) {
      return (
        '<li class="' +
        e.type +
        '"><strong>' +
        byId[e.a].label +
        ' — ' +
        byId[e.b].label +
        ':</strong> ' +
        e.detail +
        ' <em>(' +
        TYPE_LABEL[e.type] +
        ')</em></li>'
      );
    })
    .join('');

  function applyHighlight(id: string | null) {
    if (!id) {
      graphBoard.classList.remove('has-focus');
      return;
    }
    graphBoard.classList.add('has-focus');
    const litNodes: Record<string, boolean> = {};
    litNodes[id] = true;
    data.edges.forEach(function (e, i) {
      const lit = e.a === id || e.b === id;
      if (lit) {
        litNodes[e.a] = true;
        litNodes[e.b] = true;
      }
      graphBoard.querySelector('[data-edge="' + i + '"]')!.classList.toggle('lit', lit);
      graphBoard.querySelector('[data-edge-label="' + i + '"]')!.classList.toggle('lit', lit);
    });
    graphBoard.querySelectorAll('[data-node]').forEach(function (el) {
      el.classList.toggle('lit', !!litNodes[el.getAttribute('data-node')!]);
    });
  }
  graphBoard.querySelectorAll('[data-node]').forEach(function (el) {
    const id = el.getAttribute('data-node');
    el.addEventListener('mouseenter', function () {
      if (!graphPinned) applyHighlight(id);
    });
    el.addEventListener('mouseleave', function () {
      if (!graphPinned) applyHighlight(null);
    });
    el.addEventListener('focus', function () {
      if (!graphPinned) applyHighlight(id);
    });
    el.addEventListener('blur', function () {
      if (!graphPinned) applyHighlight(null);
    });
    el.addEventListener('click', function () {
      graphPinned = graphPinned === id ? null : id;
      graphBoard.querySelectorAll('[data-node]').forEach(function (n) {
        n.setAttribute(
          'aria-pressed',
          n.getAttribute('data-node') === graphPinned ? 'true' : 'false',
        );
      });
      applyHighlight(graphPinned);
    });
  });
  graphBoard.onclick = function (ev) {
    if (ev.target !== graphBoard) return;
    graphPinned = null;
    graphBoard.querySelectorAll('[data-node]').forEach(function (n) {
      n.setAttribute('aria-pressed', 'false');
    });
    applyHighlight(null);
  };
}
function openNpc(key: string | null, trigger: HTMLElement): void {
  const data = key ? NPC_DATA[key] : undefined;
  if (!data || npcOpen) return;
  npcOpen = true;
  npcTrigger = trigger || null;
  clearTimeout(npcCloseTimer);
  elemento('npc-modal-title').textContent = data.title;
  elemento('npc-modal-role').textContent = data.role;
  elemento('npc-modal-bg').innerHTML = data.bg
    .map(function (t) {
      return '<p>' + t + '</p>';
    })
    .join('');
  elemento('npc-modal-mystery').textContent = data.mystery;
  renderNpcGraph(data);
  npcOverlay.hidden = false;
  npcOverlay.scrollTop = 0;
  document.documentElement.classList.add('npc-lock');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (npcOpen) npcOverlay.classList.add('open');
    });
  });
  npcCloseBtn.focus({ preventScroll: true });
}
function closeNpc() {
  if (!npcOpen) return;
  npcOpen = false;
  npcOverlay.classList.remove('open');
  clearTimeout(npcCloseTimer);
  npcCloseTimer = setTimeout(
    function () {
      npcOverlay.hidden = true;
      document.documentElement.classList.remove('npc-lock');
    },
    MOVIMENTO_REDUZIDO ? 30 : 320,
  );
  if (npcTrigger) npcTrigger.focus({ preventScroll: true });
}
document.querySelectorAll<HTMLElement>('[data-npc-open]').forEach(function (b) {
  b.addEventListener('click', function () {
    openNpc(b.getAttribute('data-npc-open'), b);
  });
});
document.querySelectorAll<HTMLElement>('.npc[data-npc]').forEach(function (card) {
  card.addEventListener('click', function (ev) {
    if ((ev.target as Element).closest('[data-npc-open]')) return;
    openNpc(card.getAttribute('data-npc'), card.querySelector<HTMLElement>('[data-npc-open]')!);
  });
});
npcCloseBtn.addEventListener('click', closeNpc);
/* mesma regra do diario: pressionar dentro e soltar fora nao fecha */
let npcPressOnBackdrop = false,
  npcReleaseOnBackdrop = false;
npcOverlay.addEventListener('pointerdown', function (ev) {
  npcPressOnBackdrop = ev.target === npcOverlay;
  npcReleaseOnBackdrop = false;
});
npcOverlay.addEventListener('pointerup', function (ev) {
  npcReleaseOnBackdrop = ev.target === npcOverlay;
});
npcOverlay.addEventListener('pointercancel', function () {
  npcPressOnBackdrop = false;
  npcReleaseOnBackdrop = false;
});
npcOverlay.addEventListener('click', function (ev) {
  const genuineOutside = npcPressOnBackdrop && npcReleaseOnBackdrop && ev.target === npcOverlay;
  npcPressOnBackdrop = false;
  npcReleaseOnBackdrop = false;
  if (genuineOutside) closeNpc();
});
document.addEventListener('keydown', function (ev) {
  if (!npcOpen) return;
  if (ev.key === 'Escape') {
    ev.preventDefault();
    closeNpc();
    return;
  }
  if (ev.key !== 'Tab') return;
  const focusables = npcOverlay.querySelectorAll<HTMLElement>('button:not(:disabled)');
  if (!focusables.length) return;
  const first = focusables[0],
    last = focusables[focusables.length - 1];
  if (ev.shiftKey && document.activeElement === first) {
    ev.preventDefault();
    last.focus();
  } else if (!ev.shiftKey && document.activeElement === last) {
    ev.preventDefault();
    first.focus();
  }
});

/* ============ linha-guia da timeline ============ */
const timeline = elemento('timeline');
const guideFill = elemento('guide-fill');
function updateTimeline() {
  if (currentView !== 'campanha') return;
  const r = timeline.getBoundingClientRect();
  const center = window.innerHeight * 0.55;
  let progress = (center - r.top) / Math.max(r.height, 1);
  progress = Math.max(0, Math.min(1, progress));
  guideFill.style.height = progress * 100 + '%';
  document.querySelectorAll('.tl-event').forEach(function (ev) {
    const dot = ev.querySelector('.tl-dot')!;
    const er = ev.getBoundingClientRect();
    dot.classList.toggle('lit', er.top < center);
  });
}
window.addEventListener(
  'scroll',
  function () {
    requestAnimationFrame(updateTimeline);
  },
  { passive: true },
);
window.addEventListener('resize', updateTimeline);

/* ============ animações ao rolar ============ */
let revealIO: IntersectionObserver | null = null;
function observeReveals() {
  if (!('IntersectionObserver' in window) || MOVIMENTO_REDUZIDO) {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('in');
    });
    return;
  }
  if (!revealIO) {
    revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO!.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 },
    );
  }
  document.querySelectorAll('.view.active .reveal:not(.in)').forEach(function (el) {
    revealIO!.observe(el);
  });
}

/* ============ início ============ */
const startView = (window.location.hash || '').replace('#', '');
goto(VIEWS.indexOf(startView) >= 0 ? startView : 'inicio', true);
observeReveals();
updateTimeline();
/* fallback: se a animação de entrada não disparar, o conteúdo aparece mesmo assim */
setTimeout(function () {
  document.querySelectorAll('.reveal').forEach(function (el) {
    el.classList.add('in');
  });
}, 1600);

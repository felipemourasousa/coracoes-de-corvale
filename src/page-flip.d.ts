// Declaração mínima do page-flip 2.0.7 (a biblioteca não traz tipos).
declare module 'page-flip' {
  export interface PageFlipSettings {
    width: number;
    height: number;
    size?: string;
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    showCover?: boolean;
    drawShadow?: boolean;
    flippingTime?: number;
    usePortrait?: boolean;
    startZIndex?: number;
    autoSize?: boolean;
    maxShadowOpacity?: number;
    mobileScrollSupport?: boolean;
    swipeDistance?: number;
    clickEventForward?: boolean;
    useMouseEvents?: boolean;
    showPageCorners?: boolean;
    disableFlipByClick?: boolean;
  }
  interface Ponto {
    x: number;
    y: number;
  }
  /* `calc`, `do`, `isPointOnCorners` e o `animation` e o `timer` do render são privados na biblioteca: a versão está
     travada em 2.0.7 no package.json, conferir aqui antes de atualizar */
  export interface FlipController {
    calc: { getPosition(): Ponto } | null;
    do(pagePos: Ponto): void;
    isPointOnCorners(globalPos: Ponto): boolean;
    showCorner(globalPos: Ponto): void;
  }
  export class PageFlip {
    constructor(el: HTMLElement, settings: PageFlipSettings);
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    on(event: 'flip', handler: (e: { data: number }) => void): void;
    on(event: 'changeState', handler: (e: { data: string }) => void): void;
    on(event: 'changeOrientation', handler: (mode: string) => void): void;
    flip(page: number, corner?: string): void;
    flipNext(corner?: string): void;
    flipPrev(corner?: string): void;
    turnToPage(page: number): void;
    getRender(): {
      animation: { startedAt: number; durationFrame: number } | null;
      timer: number;
      finishAnimation(): void;
      convertToPage(pos: Ponto): Ponto;
    };
    getFlipController(): FlipController;
    getSettings(): PageFlipSettings;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getOrientation(): string;
    update(): void;
    destroy(): void;
  }
}

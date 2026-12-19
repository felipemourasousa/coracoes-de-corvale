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
    getRender(): { finishAnimation(): void };
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getOrientation(): string;
    update(): void;
    destroy(): void;
  }
}

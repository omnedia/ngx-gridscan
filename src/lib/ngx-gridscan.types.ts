export type GridScanLineStyle = 'solid' | 'dashed' | 'dotted';
export type GridScanDirection = 'forward' | 'backward' | 'pingpong';

export interface NgxGridscanStyle {
  [key: string]: string | number | null;
}

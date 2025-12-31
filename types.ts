export interface ProcessOptions {
  type: 'BACKGROUND' | 'FACE' | 'DRESS';
  color?: string;
  promptDetails?: string;
}

export interface SizeConfig {
  name: string;
  widthMm: number;
  heightMm: number;
  description: string;
}

export enum ProcessingStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
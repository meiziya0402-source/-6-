export interface StyleConfig {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface GeneratedImage {
  styleId: string;
  status: GenerationStatus;
  imageUrl?: string;
  error?: string;
}

export type GenerationMap = Record<string, GeneratedImage>;
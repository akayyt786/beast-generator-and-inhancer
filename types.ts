
export enum AppView {
  GENERATOR = 'generator',
  ENHANCER = 'enhancer',
  LIBRARY = 'library',
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: Date;
}

export interface ImageData {
  data: string; // base64 encoded string
  mimeType: string;
}

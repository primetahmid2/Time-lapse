
export enum InteractionType {
  HUGGING = 'hugging',
  WALKING = 'walking holding hands',
  BENCH = 'sitting on a wooden park bench talking',
  ALBUM = 'looking at an old photo album together',
  TEACHING = 'adult teaching the child how to fold a paper airplane',
  SUNSET = 'standing side by side looking at a beautiful sunset'
}

export interface ImageState {
  file: File | null;
  preview: string | null;
  base64: string | null;
}

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
}

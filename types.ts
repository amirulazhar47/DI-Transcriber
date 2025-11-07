
export interface TranscriptionEntry {
  id: number;
  text: string;
  timestamp: Date;
}

export type AppStatus = 'idle' | 'initializing' | 'recording' | 'stopping' | 'error';

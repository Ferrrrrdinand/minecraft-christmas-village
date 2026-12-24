export type TabId = 'memories' | 'song' | 'quotes' | 'bucketlist';

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  icon: string;
  desc: string;
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string;
}

export interface BucketItem {
  id: string;
  text: string;
  cat: string;
  done: boolean;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  color: string;
  tempoMs: number;
  notes: Array<[string, number]>;
}

export interface AdvancementState {
  visible: boolean;
  title: string;
  desc: string;
  icon: string;
}

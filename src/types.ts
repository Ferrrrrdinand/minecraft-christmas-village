export type TabId = 'memories' | 'song' | 'quotes' | 'bucketlist';

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  icon: string;
  desc: string;
  image?: string;
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string;
}

export type QuestDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Epic';
export type QuestionMode = 'choice' | 'text';

export interface QuestObjective {
  id: string;
  label: string;
  done: boolean;
}

export interface BucketItem {
  id: string;
  title: string;
  briefing: string;
  cat: string;
  difficulty: QuestDifficulty;
  xp: number;
  mode: QuestionMode;
  question: string;
  options?: string[];
  correctIdx?: number;
  acceptedAnswers?: string[];
  hint?: string;
  funFact: string;
  objectives: QuestObjective[];
  claimed: boolean;
}

export interface TrackStep {
  melody: string;
  beats: number;
  chord?: string[];
  bass?: string;
  bell?: boolean;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  color: string;
  tempoMs: number;
  steps: TrackStep[];
}

export interface AdvancementState {
  visible: boolean;
  title: string;
  desc: string;
  icon: string;
}

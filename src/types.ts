export type TabType = 'home' | 'theory' | 'derive' | 'visual' | 'verify' | 'chat';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  content: string;
}

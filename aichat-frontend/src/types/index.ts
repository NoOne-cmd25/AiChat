export interface ChatMessage {
  id: string;
  content: string;
  isAI: boolean;
  timestamp: number;
}

export interface ChatRoom {
  id: number;
  name?: string;
  createdAt?: number;
}

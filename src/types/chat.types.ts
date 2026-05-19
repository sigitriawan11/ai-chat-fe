export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
  messages: Message[];
}

export interface SendMessagePayload {
  message: string;
  sessionId: string;
}

export interface ChatResponse {
  message: string;
  sessionId: string;
}

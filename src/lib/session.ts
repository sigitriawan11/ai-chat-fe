import { ChatSession } from '@/types/chat.types';

const SESSIONS_KEY = 'ai_chat_sessions';
const ACTIVE_SESSION_KEY = 'ai_chat_active_session';

export function generateId(): string {
  return crypto.randomUUID();
}

export function getSessions(): ChatSession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatSession[];
    return parsed.map((s) => ({
      ...s,
      createdAt: new Date(s.createdAt),
      messages: s.messages.map((m) => ({ ...m, createdAt: new Date(m.createdAt) })),
    }));
  } catch {
    return [];
  }
}

export function saveSessions(sessions: ChatSession[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}

export function getActiveSessionId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(ACTIVE_SESSION_KEY);
}

export function setActiveSessionId(id: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ACTIVE_SESSION_KEY, id);
}

export function createNewSession(): ChatSession {
  return {
    id: generateId(),
    title: 'New Chat',
    createdAt: new Date(),
    messages: [],
  };
}

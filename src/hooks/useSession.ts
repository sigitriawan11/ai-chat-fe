'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getSessions,
  saveSessions,
  getActiveSessionId,
  setActiveSessionId,
  createNewSession,
} from '@/lib/session';
import { ChatSession, Message } from '@/types/chat.types';

export function useSession() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveId] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let stored = getSessions();
    let activeId = getActiveSessionId();

    if (stored.length === 0) {
      const newSession = createNewSession();
      stored = [newSession];
      activeId = newSession.id;
      saveSessions(stored);
      setActiveSessionId(newSession.id);
    } else if (!activeId || !stored.find((s) => s.id === activeId)) {
      activeId = stored[0].id;
      setActiveSessionId(activeId);
    }

    setSessions(stored);
    setActiveId(activeId);
    setInitialized(true);
  }, []);

  const activeSession = sessions.find((s) => s.id === activeSessionId) ?? null;

  const switchSession = useCallback((id: string) => {
    setActiveId(id);
    setActiveSessionId(id);
  }, []);

  const newSession = useCallback(() => {
    const session = createNewSession();
    setSessions((prev) => {
      const updated = [session, ...prev];
      saveSessions(updated);
      return updated;
    });
    setActiveId(session.id);
    setActiveSessionId(session.id);
  }, []);

  const appendMessage = useCallback((sessionId: string, message: Message) => {
    setSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id !== sessionId) return s;
        const messages = [...s.messages, message];
        const title =
          s.messages.length === 0 && message.role === 'user'
            ? message.content.slice(0, 40)
            : s.title;
        return { ...s, messages, title };
      });
      saveSessions(updated);
      return updated;
    });
  }, []);

  const updateLastAssistantMessage = useCallback((sessionId: string, content: string) => {
    setSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id !== sessionId) return s;
        const messages = [...s.messages];
        const lastIdx = messages.length - 1;
        if (lastIdx >= 0 && messages[lastIdx].role === 'assistant') {
          messages[lastIdx] = { ...messages[lastIdx], content };
        }
        return { ...s, messages };
      });
      saveSessions(updated);
      return updated;
    });
  }, []);

  return {
    sessions,
    activeSession,
    activeSessionId,
    initialized,
    switchSession,
    newSession,
    appendMessage,
    updateLastAssistantMessage,
  };
}

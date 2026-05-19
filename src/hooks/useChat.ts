'use client';

import { useState, useCallback } from 'react';
import { sendMessageStream } from '@/services/chat.service';
import { Message } from '@/types/chat.types';
import { generateId } from '@/lib/session';

interface UseChatOptions {
  sessionId: string;
  onAppendMessage: (sessionId: string, message: Message) => void;
  onUpdateLastAssistant: (sessionId: string, content: string) => void;
}

export function useChat({ sessionId, onAppendMessage, onUpdateLastAssistant }: UseChatOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      setError(null);
      setIsLoading(true);

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: content.trim(),
        createdAt: new Date(),
      };
      onAppendMessage(sessionId, userMessage);

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: '',
        createdAt: new Date(),
      };
      onAppendMessage(sessionId, assistantMessage);

      let accumulated = '';

      await sendMessageStream(
        { message: content.trim(), sessionId },
        (chunk) => {
          accumulated += chunk;
          onUpdateLastAssistant(sessionId, accumulated);
        },
        () => {
          setIsLoading(false);
        },
        (err) => {
          setError(err.message);
          onUpdateLastAssistant(sessionId, 'Error: ' + err.message);
          setIsLoading(false);
        }
      );
    },
    [sessionId, isLoading, onAppendMessage, onUpdateLastAssistant]
  );

  return { sendMessage, isLoading, error };
}

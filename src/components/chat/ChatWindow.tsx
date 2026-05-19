'use client';

import React, { useEffect, useRef } from 'react';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';
import { useChat } from '@/hooks/useChat';
import { Message, ChatSession } from '@/types/chat.types';
import { Empty } from 'antd';
import { MessageOutlined } from '@ant-design/icons';

interface ChatWindowProps {
  session: ChatSession;
  onAppendMessage: (sessionId: string, message: Message) => void;
  onUpdateLastAssistant: (sessionId: string, content: string) => void;
}

export function ChatWindow({ session, onAppendMessage, onUpdateLastAssistant }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  const { sendMessage, isLoading } = useChat({
    sessionId: session.id,
    onAppendMessage,
    onUpdateLastAssistant,
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-semibold text-gray-700 truncate">{session.title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {session.messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <MessageOutlined className="text-5xl mb-3" />
            <p className="text-base">Start a conversation</p>
            <p className="text-xs mt-1">Type a message below to begin</p>
          </div>
        ) : (
          session.messages.map((msg) => <ChatBubble key={msg.id} message={msg} />)
        )}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}

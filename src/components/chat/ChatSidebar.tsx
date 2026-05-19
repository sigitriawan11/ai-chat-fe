'use client';

import React from 'react';
import { Button, Tooltip } from 'antd';
import { PlusOutlined, MessageOutlined, RobotOutlined } from '@ant-design/icons';
import { ChatSession } from '@/types/chat.types';

interface ChatSidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
  collapsed?: boolean;
}

export function ChatSidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  collapsed,
}: ChatSidebarProps) {
  return (
    <div
      className={`flex flex-col h-full bg-gray-900 text-white transition-all duration-200 ${
        collapsed ? 'w-0 overflow-hidden' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <RobotOutlined className="text-blue-400 text-xl" />
          <span className="font-semibold text-sm">AI Chat</span>
        </div>
        <Tooltip title="New Chat">
          <Button
            type="text"
            icon={<PlusOutlined />}
            onClick={onNewSession}
            className="text-gray-400 hover:text-white hover:bg-gray-700"
            size="small"
          />
        </Tooltip>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {sessions.length === 0 ? (
          <p className="text-xs text-gray-500 text-center mt-4 px-4">No chats yet</p>
        ) : (
          sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-700 transition-colors truncate ${
                activeSessionId === session.id ? 'bg-gray-700 text-white' : 'text-gray-300'
              }`}
            >
              <MessageOutlined className="flex-shrink-0 text-xs" />
              <span className="truncate">{session.title}</span>
            </button>
          ))
        )}
      </div>

      <div className="p-4 border-t border-gray-700">
        <p className="text-xs text-gray-500 text-center">Guest Session</p>
      </div>
    </div>
  );
}

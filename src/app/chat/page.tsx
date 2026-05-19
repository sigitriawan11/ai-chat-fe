'use client';

import React, { useState } from 'react';
import { ChatSidebar } from '@/components/chat/ChatSidebar';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { useSession } from '@/hooks/useSession';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { Button } from 'antd';

export default function ChatPage() {
  const {
    sessions,
    activeSession,
    activeSessionId,
    initialized,
    switchSession,
    newSession,
    appendMessage,
    updateLastAssistantMessage,
  } = useSession();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (!initialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <ChatSidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={switchSession}
        onNewSession={newSession}
        collapsed={sidebarCollapsed}
      />

      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex items-center px-3 py-2 border-b border-gray-200 bg-white">
          <Button
            type="text"
            icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setSidebarCollapsed((v) => !v)}
            size="small"
            className="text-gray-500"
          />
        </div>

        <div className="flex-1 overflow-hidden">
          {activeSession ? (
            <ChatWindow
              session={activeSession}
              onAppendMessage={appendMessage}
              onUpdateLastAssistant={updateLastAssistantMessage}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
              Select or create a chat session
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

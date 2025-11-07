'use client';

import { useCallback, useMemo, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatWindow } from '@/components/ChatWindow';
import type { Conversation, Message } from '@/data/conversations';
import { conversations as seededConversations } from '@/data/conversations';

function bootstrapConversations(): Conversation[] {
  return seededConversations.map((conversation) => ({
    ...conversation,
    messages: conversation.messages.map((message) => ({ ...message }))
  }));
}

export default function HomePage() {
  const [conversations, setConversations] = useState<Conversation[]>(bootstrapConversations);
  const [activeId, setActiveId] = useState<string>(conversations[0]?.id ?? '');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = useMemo(() => {
    if (!searchTerm.trim()) return conversations;
    const normalized = searchTerm.toLowerCase();
    return conversations.filter((conversation) => {
      const haystack = [conversation.name, conversation.lastMessagePreview].join(' ').toLowerCase();
      return haystack.includes(normalized);
    });
  }, [conversations, searchTerm]);

  const activeConversation = conversations.find((conversation) => conversation.id === activeId);

  const handleSelectConversation = useCallback((id: string) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === id ? { ...conversation, unreadCount: undefined } : conversation
      )
    );
  }, []);

  const handleSendMessage = useCallback(
    (message: Omit<Message, 'id'>) => {
      if (!activeConversation) return;

      const messageId = `local-${crypto.randomUUID()}`;
      const updatedMessage: Message = { ...message, id: messageId };

      setConversations((prev) =>
        prev.map((conversation) => {
          if (conversation.id !== activeId) return conversation;
          const updatedMessages = [...conversation.messages, updatedMessage];
          return {
            ...conversation,
            messages: updatedMessages,
            lastMessagePreview: message.body,
            lastActive: message.timestamp,
            unreadCount: undefined
          };
        })
      );

      window.setTimeout(() => {
        setConversations((prev) =>
          prev.map((conversation) => {
            if (conversation.id !== activeId) return conversation;
            const autoReply: Message = {
              id: `reply-${crypto.randomUUID()}`,
              sender: 'them',
              body: 'Love it! Saving this in Mustafizur Chat.',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            const updatedMessages = [...conversation.messages, autoReply];
            return {
              ...conversation,
              messages: updatedMessages,
              lastMessagePreview: autoReply.body,
              lastActive: autoReply.timestamp
            };
          })
        );
      }, 1400);
    },
    [activeConversation, activeId]
  );

  return (
    <main className="app-shell">
      <Sidebar
        conversations={filteredConversations}
        selectedId={activeId}
        onSelect={handleSelectConversation}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
      {activeConversation ? (
        <ChatWindow conversation={activeConversation} onSendMessage={handleSendMessage} />
      ) : (
        <div className="chat-window">
          <div className="chat-window-placeholder">
            <h2>Welcome to Mustafizur Chat</h2>
            <p>
              Pick a conversation to continue where you left off or start a new discussion. Messages stay local to this
              demo experience.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

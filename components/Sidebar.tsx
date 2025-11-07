'use client';

import { ChangeEvent } from 'react';
import type { Conversation } from '@/data/conversations';
import { IconDotsVertical, IconMessageCircle, IconPlus, IconUserPlus } from '@tabler/icons-react';
import Image from 'next/image';

type SidebarProps = {
  conversations: Conversation[];
  selectedId?: string;
  onSelect: (id: string) => void;
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
};

const headerActions = [
  { label: 'New chat', icon: IconMessageCircle },
  { label: 'Create room', icon: IconPlus },
  { label: 'Invite', icon: IconUserPlus },
  { label: 'More options', icon: IconDotsVertical }
];

export function Sidebar({ conversations, selectedId, onSelect, searchTerm, onSearchTermChange }: SidebarProps) {
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchTermChange(event.target.value);
  };

  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <Image
          className="avatar"
          src="https://i.pravatar.cc/150?img=12"
          alt="Mustafizur Rahman"
          width={44}
          height={44}
          priority
        />
        <div className="header-actions">
          {headerActions.map((action) => (
            <button key={action.label} className="icon-btn" title={action.label} type="button">
              <action.icon size={20} stroke={1.6} />
            </button>
          ))}
        </div>
      </header>

      <div className="search-bar">
        <input
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
          placeholder="Search or start new chat"
        />
      </div>

      <div className="chat-list">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            className={`chat-item ${conversation.id === selectedId ? 'active' : ''}`}
            onClick={() => onSelect(conversation.id)}
            type="button"
          >
            <Image
              className="chat-item-avatar"
              src={conversation.avatar}
              alt={conversation.name}
              width={48}
              height={48}
            />
            <div className="chat-item-content">
              <div>
                <div className="chat-title">{conversation.name}</div>
                <div className="chat-preview">{conversation.lastMessagePreview}</div>
              </div>
              <div className="chat-meta">
                <span>{conversation.lastActive}</span>
                {conversation.unreadCount ? <span className="badge">{conversation.unreadCount}</span> : null}
              </div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}

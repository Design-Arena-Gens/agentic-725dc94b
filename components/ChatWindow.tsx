'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  IconCamera,
  IconMicrophone2,
  IconMoodSmile,
  IconPaperclip,
  IconPhone,
  IconSearch,
  IconSend,
  IconVideo
} from '@tabler/icons-react';
import type { Conversation, Message } from '@/data/conversations';
import Image from 'next/image';

type ChatWindowProps = {
  conversation: Conversation;
  onSendMessage: (message: Omit<Message, 'id'>) => void;
};

export function ChatWindow({ conversation, onSendMessage }: ChatWindowProps) {
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraft('');
  }, [conversation.id]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [conversation.messages.length, scrollRef]);

  useEffect(() => {
    if (!draft.trim()) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const timer = window.setTimeout(() => setIsTyping(false), 1800);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content) return;

    onSendMessage({
      body: content,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setDraft('');
  };

  return (
    <div className="chat-window">
      <header className="chat-header">
        <div className="chat-header-left">
          <Image
            className="chat-item-avatar"
            src={conversation.avatar}
            alt={conversation.name}
            width={48}
            height={48}
          />
          <div>
            <div className="chat-name">{conversation.name}</div>
            <div className="chat-status">{conversation.status}</div>
          </div>
        </div>
        <div className="header-actions">
          {[IconSearch, IconPhone, IconVideo].map((Icon, index) => (
            <button key={index} className="icon-btn" type="button">
              <Icon size={20} stroke={1.6} />
            </button>
          ))}
        </div>
      </header>

      <div className="chat-body" ref={scrollRef}>
        {conversation.messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'me' ? 'message-out' : 'message-in'}`}
          >
            <span>{message.body}</span>
            <span className="message-time">{message.timestamp}</span>
          </div>
        ))}
        {isTyping && (
          <div className="typing-indicator">
            <span>Typing</span>
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        )}
      </div>

      <form className="composer" onSubmit={handleSubmit}>
        {[IconMoodSmile, IconPaperclip, IconCamera, IconMicrophone2].map((Icon, index) => (
          <button key={index} className="icon-btn" type="button">
            <Icon size={20} stroke={1.6} />
          </button>
        ))}
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Message"
          rows={1}
        />
        <button className="send-button" type="submit" aria-label="Send message">
          <IconSend size={20} stroke={1.6} />
        </button>
      </form>
    </div>
  );
}

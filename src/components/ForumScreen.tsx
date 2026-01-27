'use client';

import React, { useState, useEffect, useRef } from 'react';
import { loadForumData, saveForumData } from '@/lib/utils';

interface ForumScreenProps {
  category: string;
  onBack: () => void;
}

export const ForumScreen: React.FC<ForumScreenProps> = ({ category, onBack }) => {
  const [messages, setMessages] = useState<
    Array<{ author: string; text: string; time: string }>
  >([]);
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = () => {
    const allForums = loadForumData();
    setMessages(allForums[category] || []);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const allForums = loadForumData();
    allForums[category] ||= [];

    const newMessage = {
      author: 'You',
      text: messageInput,
      time: new Date().toLocaleTimeString(),
    };

    allForums[category].push(newMessage);
    saveForumData(allForums);

    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  return (
    <div className="forum-content">
      <h2>💬 FORUM</h2>
      <div className="selected-categories">CHATROOM: {category.toUpperCase()}</div>

      <div className="forum-messages">
        {messages.length === 0 ? (
          <div className="forum-loading">No messages yet.</div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="forum-message">
              <div className="forum-message-header">
                <span className="forum-message-author">{msg.author}</span>
                <span className="forum-message-time">{msg.time}</span>
              </div>
              <div className="forum-message-text">{msg.text}</div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="forum-input-section">
        <input
          type="text"
          placeholder="TYPE YOUR MESSAGE..."
          maxLength={200}
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button
          className="btn-action btn-primary"
          onClick={handleSendMessage}
          disabled={!messageInput.trim()}
        >
          SEND →
        </button>
      </div>

      <button className="btn-back" onClick={onBack}>
        ← BACK
      </button>
    </div>
  );
};

'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Represents a single message in the chat UI.
 * - sender: who sent the message (user or bot)
 * - text: message content displayed in the UI
 */
type ChatMessage = {
  sender: 'user' | 'bot';
  text: string;
};

/**
 * Expected response shape from /api/chatbot
 */
type ChatbotResponse = {
  reply: string;
};

export default function Chatbot() {
  /**
   * Stores all chat messages displayed in the chat window.
   * Initialized with a welcome message from the bot.
   */
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: '👋 Hi! Ask me anything about cybersecurity.' },
  ]);

  /**
   * Stores the current value of the text input field.
   */
  const [input, setInput] = useState('');

  /**
   * Controls whether the chat window is open or closed.
   */
  const [isOpen, setIsOpen] = useState(false);

  /**
   * Reference to an invisible element at the bottom of the chat.
   * Used to auto-scroll when new messages appear.
   */
  const endRef = useRef<HTMLDivElement | null>(null);

  /**
   * Runs every time `messages` changes.
   * Automatically scrolls the chat window to the latest message.
   */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Handles sending a message to the chatbot API.
   * Flow:
   * 1. Validate input
   * 2. Add user message + loading placeholder
   * 3. Call /api/chatbot
   * 4. Replace placeholder with bot reply
   */
  const sendMessage = async () => {
    // Prevent sending empty or whitespace-only messages
    if (!input.trim()) return;

    const userText = input;
    setInput(''); // Clear input field immediately

    // Optimistically update UI:
    // - show user message
    // - show temporary bot "..." message
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userText },
      { sender: 'bot', text: '...' },
    ]);

    try {
      // Send message to backend API
      const res = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      // Parse API response
      const data: ChatbotResponse = await res.json();

      // Replace the "..." placeholder with the real bot reply
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { sender: 'bot', text: data.reply },
      ]);
    } catch {
      // If API call fails, replace placeholder with error message
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          sender: 'bot',
          text: '⚠️ Something went wrong. Try again.',
        },
      ]);
    }
  };

  return (
    <>
      {/* Floating button that toggles the chat window */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        style={{ position: 'fixed', bottom: 20, right: 20 }}
      >
        💬
      </button>

      {/* Chat window (only rendered when isOpen === true) */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: 70,
            right: 20,
            width: 300,
            height: 380,
            background: '#fff',
            border: '2px solid #000',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <div style={{ padding: 8, borderBottom: '2px solid #000' }}>
            Cyber Bot
          </div>

          {/* Message list */}
          <div
            style={{
              flex: 1,
              padding: 8,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  border: '1px solid #000',
                  padding: 6,
                  maxWidth: '75%',
                }}
              >
                {m.text}
              </div>
            ))}

            {/* Invisible anchor used for auto-scroll */}
            <div ref={endRef} />
          </div>

          {/* Input area */}
          <div style={{ display: 'flex', borderTop: '2px solid #000' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, padding: 6 }}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}


import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const BOT_AVATAR = 'https://i.imgur.com/7k12EPD.png';
const USER_AVATAR = 'https://i.imgur.com/8Km9tLL.png';

const initialMessages = [
  {
    sender: 'bot',
    text: 'Hello! I am PrepBuddy AI. How can I help you today?',
    timestamp: new Date().toLocaleTimeString(),
  },
];

function Chatbot() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const fetchBotResponse = async (userText) => {
    setLoading(true);
    try {
      const response = await fetch('https://api-inference.huggingface.co/models/gpt2', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer YOUR_HF_API_KEY`, // Replace with your actual key
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ inputs: userText }),
      });
      const data = await response.json();
      let botText = "Sorry, I couldn't understand.";
      if (Array.isArray(data) && data[0]?.generated_text) {
        botText = data[0].generated_text;
      } else if (data?.generated_text) {
        botText = data.generated_text;
      }
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botText,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Error fetching response.',
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }
    setLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = {
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    // Show loading message
    setMessages(prev => [
      ...prev,
      {
        sender: 'bot',
        text: 'Thinking...',
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    await fetchBotResponse(input);
  };

  return (
    <>
      {!open && (
        <button
          className="chatbot-float-icon"
          onClick={() => setOpen(true)}
          title="Chat with PrepBuddy AI"
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="20" fill="#6366f1" />
              <path d="M12 18C12 15.7909 13.7909 14 16 14H24C26.2091 14 28 15.7909 28 18V22C28 24.2091 26.2091 26 24 26H18L14 30V22C12.8954 22 12 21.1046 12 20V18Z" fill="white" />
              <circle cx="17" cy="20" r="1.5" fill="#6366f1" />
              <circle cx="20" cy="20" r="1.5" fill="#6366f1" />
              <circle cx="23" cy="20" r="1.5" fill="#6366f1" />
            </svg>
          </span>
        </button>
      )}
      {open && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <img src={BOT_AVATAR} alt="Bot" className="chatbot-avatar" />
            <span>PrepBuddy AI Chatbot</span>
            <button className="chatbot-close-btn" onClick={() => setOpen(false)} title="Close">×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chatbot-message ${msg.sender}`}
              >
                <img
                  src={msg.sender === 'bot' ? BOT_AVATAR : USER_AVATAR}
                  alt={msg.sender}
                  className="chatbot-message-avatar"
                />
                <div className="chatbot-message-bubble">
                  <span>{msg.text}</span>
                  <div className="chatbot-message-time">{msg.timestamp}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chatbot-input-area">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              className="chatbot-input"
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="chatbot-send-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;

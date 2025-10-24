


import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const BOT_AVATAR = 'https://i.imgur.com/7k12EPD.png';

function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! 👋 I'm PrepBuddy, your guide today.", timestamp: new Date().toLocaleTimeString() },
  ]);
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  // Date separator (for demo, static date)
  const dateSeparator = <div className="chatbot-date-separator">October 15, 2024</div>;

  // Option click handler (for demo, just adds message)
  const handleOptionClick = async (optionText) => {
    setMessages(prev => [...prev, { sender: 'user', text: optionText, timestamp: new Date().toLocaleTimeString() }]);
    setLoading(true);
    await sendMessage(optionText);
    setLoading(false);
  };

  const sendMessage = async (userText) => {
    // ...existing code for API call...
    // For demo, just echo userText
    setMessages(prev => [...prev, { sender: 'bot', text: `You selected: ${userText}`, timestamp: new Date().toLocaleTimeString() }]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: input, timestamp: new Date().toLocaleTimeString() }]);
    setInput('');
    setLoading(true);
    await sendMessage(input);
    setLoading(false);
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
        <div className="chatbot-container chatbot-sendbird-style">
          <div className="chatbot-header">
            <div className="chatbot-header-avatar">
              <img src={BOT_AVATAR} alt="Bot" />
            </div>
            <div className="chatbot-header-title">PrepBuddy</div>
            <button className="chatbot-close-btn" onClick={() => setOpen(false)} title="Close">×</button>
          </div>
          {dateSeparator}
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chatbot-message ${msg.sender}`}> 
                <div className={`chatbot-message-bubble chatbot-bubble-${msg.sender} ${msg.isOption ? 'chatbot-option-bubble' : ''}`}>
                  <div className="chatbot-message-sender">{msg.sender === 'user' ? 'You' : 'PrepBuddy'}</div>
                  <span className="chatbot-message-text">{msg.text}</span>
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
              disabled={loading}
            />
            <button onClick={handleSend} className="chatbot-send-btn" disabled={loading || !input.trim()}>
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
          <div className="chatbot-footer">Powered by <b>PrepBuddy</b></div>
        </div>
      )}
    </>
  );
}

export default Chatbot;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/ChatBox.css';

function ChatBox({ user, peer }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  const fetchMessages = async () => {
    const res = await axios.get(`http://localhost:5000/api/chat?sender=${user}&receiver=${peer}`);
    setMessages(res.data);
  };

  const sendMessage = async () => {
    if (!text) return;
    await axios.post('http://localhost:5000/api/chat', {
      sender: user,
      receiver: peer,
      content: text
    });
    setText('');
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="chat-box">
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === user ? 'sent' : 'received'}>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBox;

import React, { useState } from 'react';
import ChatBox from '../components/ChatBox';

function Chat() {
  const [user, setUser] = useState('Alice');
  const [peer, setPeer] = useState('Bob');

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chat</h2>
      <p>Chatting between <strong>{user}</strong> and <strong>{peer}</strong></p>
      <ChatBox user={user} peer={peer} />
    </div>
  );
}

export default Chat;

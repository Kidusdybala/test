import { useState, useEffect } from 'react';
import io, { Socket } from 'socket.io-client';
import './App.css';

interface Message {
  id: number;
  content: string;
  user: {
    id: number;
    username: string;
  };
  createdAt: string;
}

function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [room] = useState('general');

  useEffect(() => {
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    newSocket.on('message', (msgs: Message[]) => {
      setMessages(msgs);
    });

    newSocket.on('messages', (msgs: Message[]) => {
      setMessages(msgs);
    });

    newSocket.emit('joinRoom', room);
    newSocket.emit('getMessages', room);

    return () => {
      newSocket.close();
    };
  }, [room]);

  const sendMessage = () => {
    if (socket && input && userId) {
      socket.emit('sendMessage', { content: input, userId, room });
      setInput('');
    }
  };

  const createUser = async () => {
    if (username) {
      // For simplicity, assume userId is 1, or create via API
      setUserId(1); // Mock
    }
  };

  return (
    <div className="App">
      <h1>Real-time Chat</h1>
      {!userId ? (
        <div>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={createUser}>Join</button>
        </div>
      ) : (
        <div>
          <div className="messages">
            {messages.map((msg) => (
              <div key={msg.id}>
                <strong>{msg.user.username}:</strong> {msg.content}
              </div>
            ))}
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}
    </div>
  );
}

export default App;
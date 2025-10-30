import { useState, useEffect } from 'react';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import { ChatWebSocket } from './utils/websocket';

type Message = {
  id: string;
  user: string;
  text: string;
  timestamp: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [ws, setWs] = useState<ChatWebSocket | null>(null);

  useEffect(() => {
    const websocket = new ChatWebSocket(
      'ws://localhost:8080',
      (msg) => {
        setMessages((prev) => [
          ...prev,
          {
            ...msg,
            id: Date.now().toString(),
          },
        ]);
      }
    );
    websocket.connect();
    setWs(websocket);

    return () => {
      websocket.disconnect();
    };
  }, []);

  const handleSend = (text: string) => {
    if (ws) {
      ws.send(text);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="bg-blue-500 text-white p-4">
        <h1 className="text-xl font-bold">Chat App</h1>
      </div>
      <MessageList messages={messages} />
      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default App;

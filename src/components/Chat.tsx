import { useState, useEffect, useRef } from 'react';

interface Message {
    type: string;
    userId: string;
    userName: string;
    content: string;
    timestamp: string;
}

export default function Chat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [message, setMessage] = useState('');
    const [connected, setConnected] = useState(false);
    const wsRef = useRef<WebSocket | null>(null);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        // Connect to WebSocket server
        wsRef.current = new WebSocket('ws://localhost:8080');

        wsRef.current.onopen = () => {
            setConnected(true);
            console.log('Connected to chat server');
            
            // Send join message
            wsRef.current?.send(JSON.stringify({
                type: 'join',
                userId: user.id,
                userName: user.name,
                role: user.role
            }));
        };

        wsRef.current.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'message') {
                setMessages(prev => [...prev, data]);
            }
        };

        wsRef.current.onclose = () => {
            setConnected(false);
            console.log('Disconnected from chat server');
        };

        return () => {
            wsRef.current?.close();
        };
    }, []);

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !wsRef.current) return;

        const messageData = {
            type: 'message',
            userId: user.id,
            userName: user.name,
            content: message,
            timestamp: new Date().toISOString()
        };

        wsRef.current.send(JSON.stringify(messageData));
        setMessage('');
    };

    return (
        <div className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-xl">
            <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">Chat
                    <span className={`ml-2 inline-block w-2 h-2 rounded-full ${
                        connected ? 'bg-green-500' : 'bg-red-500'
                    }`}></span>
                </h3>
            </div>

            <div className="h-96 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.userId === user.id ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] rounded-lg p-3 ${
                                msg.userId === user.id
                                    ? 'bg-pink-500 text-white'
                                    : 'bg-gray-100 text-gray-800'
                            }`}
                        >
                            <p className="text-sm font-semibold mb-1">{msg.userName}</p>
                            <p className="text-sm">{msg.content}</p>
                            <p className="text-xs mt-1 opacity-75">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                    <button
                        type="submit"
                        className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                    >
                        Send
                    </button>
                </div>
            </form>
        </div>
    );
}
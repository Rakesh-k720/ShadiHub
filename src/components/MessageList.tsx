import { Message } from '@/types';

export default function MessageList({ messages }: { messages: Message[] }) {
  return (
    <div className="space-y-2 p-4 overflow-y-auto">
      {messages.map((msg) => (
        <div key={msg.id} className="p-3 rounded-lg bg-gray-100">
          <div className="font-medium">{msg.user}</div>
          <div>{msg.text}</div>
          <div className="text-xs text-gray-500">
            {new Date(msg.timestamp).toLocaleTimeString()}
          </div>
        </div>
      ))}
    </div>
  );
}

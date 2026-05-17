import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';

export default function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-3">
      {messages.map((msg, i) => (
        <MessageBubble key={i} role={msg.role} content={msg.content} />
      ))}

      {loading && (
        <div className="flex justify-start mb-2">
          <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-xs font-bold text-black mr-2 mt-1 flex-shrink-0">
            A
          </div>
          <div className="bg-zinc-800 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
            <div className="dot w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <div className="dot w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <div className="dot w-1.5 h-1.5 rounded-full bg-zinc-400" />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

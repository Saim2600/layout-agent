import { useState } from 'react';

const QUICK_PROMPTS = [
  'Convert to 9:16',
  'Move headline to top',
  'Make headline smaller',
  'Make badge bigger',
  'Change headline color to red',
  'Center the product',
  'Move offer badge higher',
];

export default function ChatInput({ onSend, loading, onReset }) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (!value.trim() || loading) return;
    onSend(value.trim());
    setValue('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-zinc-800 p-3 space-y-2">
      {/* Quick prompts */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => { setValue(p); }}
            disabled={loading}
            className="text-xs px-2.5 py-1 rounded-full border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-colors disabled:opacity-40"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input row */}
      <div className="flex gap-2">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          disabled={loading}
          placeholder="Ask me to transform the layout..."
          rows={2}
          className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 resize-none focus:outline-none focus:border-zinc-500 disabled:opacity-50"
        />
        <div className="flex flex-col gap-1.5">
          <button
            onClick={handleSubmit}
            disabled={loading || !value.trim()}
            className="px-4 py-2 bg-amber-400 text-black text-sm font-semibold rounded-xl hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
          <button
            onClick={onReset}
            disabled={loading}
            className="px-4 py-1.5 border border-zinc-700 text-zinc-500 text-xs rounded-xl hover:border-zinc-500 hover:text-zinc-300 transition-colors disabled:opacity-40"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

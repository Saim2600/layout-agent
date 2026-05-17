import { useState } from 'react';
import { useLayoutAgent } from './hooks/useLayoutAgent.js';
import ChatWindow from './components/ChatWindow.jsx';
import ChatInput from './components/ChatInput.jsx';
import WireframePreview from './components/WireframePreview.jsx';
import JsonViewer from './components/JsonViewer.jsx';

export default function App() {
  const { layout, messages, loading, sendMessage, resetLayout } = useLayoutAgent();
  const [rightTab, setRightTab] = useState('preview'); // 'preview' | 'json'

  const rootId = layout.rootNodes[0];
  const artboard = layout.nodes[rootId];
  const dims = artboard
    ? `${Math.round(artboard.width)} × ${Math.round(artboard.height)}`
    : '';

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">

      {/* ── LEFT: Chat panel ── */}
      <div className="w-[380px] flex-shrink-0 flex flex-col border-r border-zinc-800">
        {/* Header */}
        <div className="px-4 py-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <h1 className="text-sm font-semibold tracking-wide">Compra Layout Agent</h1>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Chat to transform your design layout
          </p>
        </div>

        {/* Messages */}
        <ChatWindow messages={messages} loading={loading} />

        {/* Input */}
        <ChatInput onSend={sendMessage} loading={loading} onReset={resetLayout} />
      </div>

      {/* ── RIGHT: Preview + JSON ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Tab bar */}
        <div className="flex items-center border-b border-zinc-800 px-4 gap-4 flex-shrink-0">
          <button
            onClick={() => setRightTab('preview')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              rightTab === 'preview'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Wireframe Preview
          </button>
          <button
            onClick={() => setRightTab('json')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              rightTab === 'json'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            JSON Output
          </button>
          {dims && (
            <span className="ml-auto text-xs text-zinc-600 font-mono">{dims}</span>
          )}
          {loading && (
            <span className="text-xs text-amber-400 animate-pulse">Transforming…</span>
          )}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-hidden">
          {rightTab === 'preview' ? (
            <WireframePreview layout={layout} />
          ) : (
            <JsonViewer layout={layout} />
          )}
        </div>
      </div>
    </div>
  );
}

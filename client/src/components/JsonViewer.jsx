import { useState } from 'react';

function syntaxHighlight(json) {
  const str = typeof json === 'string' ? json : JSON.stringify(json, null, 2);
  return str.replace(
    /("(\\u[\dA-Fa-f]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = 'json-num';
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? 'json-key' : 'json-str';
      } else if (/true|false/.test(match)) {
        cls = 'json-bool';
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

export default function JsonViewer({ layout }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(layout, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const rootId = layout.rootNodes[0];
  const artboard = layout.nodes[rootId];
  const dims = artboard
    ? `${Math.round(artboard.width)} × ${Math.round(artboard.height)}`
    : '';

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Layout JSON</span>
          {dims && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 font-mono">
              {dims}
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="text-xs px-2.5 py-1 rounded-lg border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-colors"
        >
          {copied ? '✓ Copied' : 'Copy JSON'}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <pre
          className="text-xs font-mono text-zinc-400 whitespace-pre-wrap break-all leading-relaxed"
          dangerouslySetInnerHTML={{ __html: syntaxHighlight(layout) }}
        />
      </div>
    </div>
  );
}

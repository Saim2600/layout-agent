import { useState, useCallback } from 'react';
import initialLayout from '../data/initialLayout.json';
import { sendChatMessage } from '../utils/api.js';

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m your layout agent. I can transform this Instagram Post design. Try: "Convert to 9:16", "Move the headline to the top", "Make the discount badge bigger", or "Change the headline color to red".',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [lastError, setLastError] = useState(null);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setLastError(null);

    // Pass only the last 6 messages as history for follow-up context
    const history = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const { explanation, updatedLayout } = await sendChatMessage(
        text,
        layout,
        history
      );
      setLayout(updatedLayout);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: explanation },
      ]);
    } catch (err) {
      const errMsg =
        err.response?.data?.error || err.message || 'Something went wrong.';
      setLastError(errMsg);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Sorry, I ran into an error: ${errMsg}` },
      ]);
    } finally {
      setLoading(false);
    }
  }, [layout, messages, loading]);

  const resetLayout = useCallback(() => {
    setLayout(initialLayout);
    setMessages([
      {
        role: 'assistant',
        content: 'Layout reset to original. What would you like to change?',
      },
    ]);
    setLastError(null);
  }, []);

  return { layout, messages, loading, lastError, sendMessage, resetLayout };
}

import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

/**
 * Send a chat message to the layout agent.
 * @param {string} message
 * @param {object} layout
 * @param {Array}  history  - last N {role, content} pairs
 * @returns {{ explanation: string, updatedLayout: object }}
 */
export async function sendChatMessage(message, layout, history = []) {
  const { data } = await api.post('/chat', { message, layout, history });
  return data;
}

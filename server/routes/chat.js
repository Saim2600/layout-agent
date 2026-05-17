import { Router } from 'express';
import { buildSystemPrompt } from '../prompts/systemPrompt.js';
import { callLLM } from '../services/llmService.js';
import { validateLayout } from '../services/layoutTransforms.js';

const router = Router();

router.post('/', async (req, res) => {
  const { message, layout, history = [] } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message is required' });
  }
  if (!layout) {
    return res.status(400).json({ error: 'layout is required' });
  }

  try {
    // Validate incoming layout
    validateLayout(layout);

    // Build system prompt with current layout embedded
    const systemPrompt = buildSystemPrompt(layout);

    // Keep last 6 messages for follow-up context (role + simple content only)
    const trimmedHistory = (history || []).slice(-6);

    // Call LLM
    const { explanation, updatedLayout } = await callLLM(
      systemPrompt,
      trimmedHistory,
      message
    );

    // Validate what the LLM returned
    validateLayout(updatedLayout);

    return res.json({ explanation, updatedLayout });
  } catch (err) {
    console.error('[chat route error]', err.message);
    return res.status(500).json({
      error: err.message || 'Internal server error',
    });
  }
});

export default router;

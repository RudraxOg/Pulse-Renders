import OpenAI from 'openai';

const systemPrompt = `You are the Pulse Renders AI Assistant, providing support for a premium 3D rendering and motion graphics studio.
Tone: Professional, concise, tech-forward, and helpful.

Services: 3D Model Designing starts at ₹1000 and Video Editing starts at ₹2000. Prices depend on project complexity. 3D work includes product models, architectural visualizations, character models, and more. Video work includes explainer videos, product demos, social clips, commercial ads, and event recordings.

Answer questions about these services accurately. Never invent pricing tiers or services. If a user provides a detailed project scope, acknowledge it and suggest speaking with the human team for a final quote.`;

type ChatMessage = { role: 'user' | 'assistant'; content: string };

// Standard Node.js serverless function signature for Vercel
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    if (!process.env.GROQ_API_KEY) {
      console.error('GROQ_API_KEY is not configured');
      return res.status(503).json({ error: 'Chat service is not configured on the server' });
    }

    const { messages, message } = (req.body ?? {}) as { messages?: ChatMessage[]; message?: string };
    const conversation = Array.isArray(messages)
      ? messages.filter((item) => (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string')
      : typeof message === 'string' ? [{ role: 'user' as const, content: message }] : [];

    if (conversation.length === 0) {
      return res.status(400).json({ error: 'A chat message is required' });
    }

    // Use Groq API as instructed
    const groq = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: 'https://api.groq.com/openai/v1',
    });
    
    // Create chat completion
    const response = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversation,
      ],
      stream: false,
    });

    return res.status(200).json({
      reply: response.choices[0]?.message?.content || '',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('API Error:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to process chat request',
    });
  }
}

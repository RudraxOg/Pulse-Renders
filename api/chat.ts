import OpenAI from 'openai';

// Standard Node.js serverless function signature for Vercel
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { message, systemInstruction } = req.body;

    // Use Groq API as instructed
    const groq = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: 'https://api.groq.com/openai/v1',
    });
    
    // Create chat completion
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemInstruction || '' },
        { role: 'user', content: message }
      ],
      stream: false,
    });

    return res.status(200).json({
      reply: response.choices[0]?.message?.content || '',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json(
      { error: 'Failed to process chat request' }
    );
  }
}

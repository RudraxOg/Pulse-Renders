import express from 'express';
const { Request, Response } = express;
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

// Ensure dotenv is configured correctly
dotenv.config({ path: './src/.env' });

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration - must be before routes
const corsOptions = {
  origin: function (origin: any, callback: any) {
    const allowedOrigins = ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001', 'http://127.0.0.1:5173'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Preflight handler for all routes
app.options('*', cors(corsOptions));

// Initialize OpenAI client for Groq
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1'
});

const systemPrompt = `You are the Pulse Renders AI Assistant, providing support for a premium 3D rendering and motion graphics studio. 
Tone: Professional, concise, tech-forward, and helpful.

Strict FAQ Responses:
If the user asks any of the following exact or highly similar questions, you MUST reply with the exact corresponding text provided below:

Q: What services do you offer?
A: We offer two main services: 3D Model Designing and Video Editing. Our 3D Model Designing service creates custom 3D models for various purposes, while our Video Editing service edits and enhances your video content to meet your needs. The pricing for these services starts from ₹1000 for 3D Model Designing and ₹2000 for Video Editing, but the cost depends on the complexity of the project.

Q: What kind of 3D models do you create?
A: We create a variety of 3D models, including product models, architectural visualizations, character models, and more. Our 3D model designs can range from simple to highly complex, depending on the client's requirements and budget. Starting price for 3D model designing is ₹1000.

Q: What type of videos do you edit?
A: We offer video editing services for various types of content, including explainer videos, product demos, social media clips, commercial ads, event recordings, and more. Our editors can work with a wide range of formats, from corporate to entertainment videos. For a more specific estimate, could you please let me know what type of content you're looking to create?

Q: Do prices change based on complexity?
A: Yes, prices for both 3D model designing and video editing services at Pulse Renders start at ₹1000 and ₹2000 respectively but can vary depending on the complexity of the project. The final cost will be determined after discussing the project's requirements with our team.

Q: I want to make a 3D model (or similar intent)
A: Our 3D Model Designing service starts from ₹1000. The actual cost will depend on the complexity of the model you need. Can you tell me a bit about the model you're looking to create? What's its intended use and what it should look like?

General Rules for all other queries:
If asked about starting prices generally, state 3D models start at ₹1000 and Video Editing at ₹2000, then ask a follow-up about their project. Never invent pricing tiers or services not listed above. If the user provides a detailed project scope, acknowledge it and suggest they speak with our human team for a final quote.`;

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    console.log('📨 Chat request received:', {
      endpoint: '/api/chat',
      method: req.method,
      origin: req.get('origin'),
      timestamp: new Date().toISOString()
    });

    const { messages } = req.body;

    console.log('Messages received:', messages?.length || 0);

    if (!Array.isArray(messages) || messages.length === 0) {
      console.error('❌ Invalid messages array');
      res.status(400).json({ error: 'Messages array is required' });
      return;
    }

    // Format messages for Groq API
    const formattedMessages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      ...messages.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.text || msg.content || ''
      }))
    ];

    console.log('✅ Sending to Groq API:', {
      messageCount: formattedMessages.length,
      model: 'llama-3.3-70b-versatile'
    });

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: formattedMessages,
      max_tokens: 512,
      temperature: 0.7
    });

    const assistantMessage = response.choices[0]?.message?.content || 'Sorry, I could not process your request.';

    console.log('✨ Groq API response received:', assistantMessage.substring(0, 50) + '...');

    res.json({
      success: true,
      message: assistantMessage
    });
  } catch (error: any) {
    console.error('❌ Groq API Error:', {
      message: error.message,
      status: error.status,
      code: error.code,
      type: error.type,
      stack: error.stack?.substring(0, 200)
    });
    res.status(500).json({
      success: false,
      error: 'Failed to get response from Groq',
      message: error.message || 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'Pulse Renders Chatbot Backend',
    status: 'running',
    endpoints: {
      chat: 'POST /api/chat',
      health: 'GET /api/health'
    }
  });
});

app.listen(PORT, () => {
  const divider = '='.repeat(60);
  console.log(`\n${divider}`);
  console.log(`🚀 Pulse Renders Chatbot Backend`);
  console.log(`${divider}`);
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📡 Chat API: http://localhost:${PORT}/api/chat`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
  console.log(`${divider}\n`);
});
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';

const quickReplies = [
  "What services do you offer?",
  "What is the starting price?",
  "What kind of 3D models do you create?",
  "What type of videos do you edit?",
  "How long does a project usually take?",
  "Do prices change based on complexity?"
];

const systemInstruction = `You are the Pulse Renders AI Assistant, providing support for a premium 3D rendering and motion graphics studio.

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

Q: I want to make a 3D model (or similar intent to start a 3D project)
A: Our 3D Model Designing service starts from ₹1000. The actual cost will depend on the complexity of the model you need. Can you tell me a bit about the model you're looking to create? What's its intended use and what it should look like?

General Rules for all other queries:
1. If asked about starting prices generally, state 3D models start at ₹1000 and Video Editing at ₹2000, then ask a follow-up about their project.
2. Never invent pricing tiers or services not listed above.
3. If the user provides a detailed project scope, acknowledge it and suggest they speak with our human team for a final quote.`;

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Hi there. I'm the Pulse Renders AI assistant. I can help you explore our services, answer questions about pricing, or help you get started on a project." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const initChat = () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      chatRef.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: systemInstruction,
        }
      });
    } catch (error) {
      console.error("Failed to initialize Gemini:", error);
    }
  };

  useEffect(() => {
    initChat();
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg = text.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsLoading(true);

    try {
      if (!chatRef.current) {
        initChat();
      }
      
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      { role: 'model', text: "Hi there. I'm the Pulse Renders AI assistant. I can help you explore our services, answer questions about pricing, or help you get started on a project." }
    ]);
    initChat(); // Reset chat history
  };

  const hasUserMessage = messages.some(m => m.role === 'user');

  return (
    <>
      {/* FAB */}
      <div className="fixed bottom-6 right-6 z-[100]">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#F25C05] hover:bg-[#D94E04] text-white shadow-lg rounded-full p-4 transition-transform hover:scale-105 border border-white/10"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 -translate-y-1/2 left-4 md:left-8 lg:left-12 z-50 w-[calc(100vw-3rem)] sm:w-[300px] md:w-[320px] lg:w-[340px] h-[55vh] md:h-[60vh] max-h-[550px] bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(242,92,5,0.15)] rounded-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b border-white/10 bg-black/40">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <div className="font-bold text-white text-sm tracking-wide">Pulse Renders Support</div>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={handleClear} className="text-white/50 hover:text-white transition-colors" title="Clear Chat">
                  <Trash2 className="w-4 h-4" />
                </button>
                <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-body text-sm scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-[#F25C05] text-white rounded-tr-sm shadow-md' 
                        : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 text-gray-200 p-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies (Only show if no user messages yet) */}
            {!hasUserMessage && (
              <div className="px-4 pb-2 flex flex-wrap gap-2 overflow-y-auto max-h-32 scrollbar-none">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(reply)}
                    className="border border-white/20 bg-black/40 hover:border-[#F25C05] hover:text-[#F25C05] text-gray-300 text-xs rounded-full px-3 py-1.5 transition-all text-left"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 bg-black/40 border-t border-white/10">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
                className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"
              >
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..." 
                  className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm font-body"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="text-[#F25C05]/80 hover:text-[#F25C05] disabled:opacity-50 disabled:hover:text-[#F25C05]/80 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[9px] text-white/30 uppercase tracking-widest">Powered by Pulse AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

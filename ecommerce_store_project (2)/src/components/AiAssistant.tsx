import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, ShoppingBag, ArrowRight } from 'lucide-react';
import { ChatMessage, Product } from '../types';

interface AiAssistantProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  isOpen,
  products,
  onClose,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: "Hello! I'm **Rufus**, your Amazon AI Shopping Assistant. Ask me anything about our 5 featured products, request comparisons, or get personalized recommendations!",
      timestamp: 'Just now',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, products }),
      });

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "I'm here to help you choose the best Amazon product for your needs!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Error fetching AI reply:', error);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "I'm here to assist! Feel free to explore our 5 products: UltraTech Headphones, NovaFit Smartwatch, AeroBrew Coffee Machine, Lumina Tablet, or EcoPulse Chair.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const presetQuestions = [
    'Which headphones have noise cancellation?',
    'Show me smartwatch health features',
    'What comes with the AeroBrew coffee machine?',
    'Tell me about the EcoPulse office chair',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white text-gray-900 h-full flex flex-col shadow-2xl border-l border-gray-200">
        
        {/* Header */}
        <div className="p-4 bg-[#131921] text-white flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#232f3e] border border-[#febd69] flex items-center justify-center text-[#febd69]">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            </div>
            <div>
              <h2 className="font-bold text-sm leading-tight">Rufus AI Shopping Assistant</h2>
              <span className="text-[10px] text-gray-400 block">Amazon AI Product Expert</span>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-800 text-gray-300 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Prompt Chips */}
        <div className="bg-gray-50 p-2.5 border-b border-gray-200 overflow-x-auto whitespace-nowrap flex gap-1.5">
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[11px] bg-white border border-gray-300 hover:border-[#e77600] text-gray-800 px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-6 h-6 rounded-full bg-[#131921] text-[#febd69] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-lg p-3 leading-relaxed shadow-2xs ${
                  msg.sender === 'user'
                    ? 'bg-[#131921] text-white rounded-br-none'
                    : 'bg-white border border-gray-200 text-gray-900 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <span
                  className={`text-[9px] mt-1 block ${
                    msg.sender === 'user' ? 'text-gray-400 text-right' : 'text-gray-400'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-6 h-6 rounded-full bg-[#febd69] text-gray-900 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-2 items-center text-gray-500">
              <Bot className="w-4 h-4 text-[#e77600] animate-bounce" />
              <span className="italic text-xs">Rufus is searching Amazon catalog...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-gray-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Rufus about products, specs, deals..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-xs outline-none focus:border-[#e77600] bg-gray-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#ffd814] hover:bg-[#f7ca00] disabled:opacity-50 text-gray-900 p-2 rounded-full cursor-pointer shadow-2xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

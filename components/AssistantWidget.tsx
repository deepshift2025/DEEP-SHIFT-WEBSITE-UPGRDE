
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Loader2 } from 'lucide-react';
import { getDeepShiftAssistantResponse } from '../services/geminiService';

const LOGO_URL = "https://i.postimg.cc/Mpsm3pDq/21.png";

const AssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; isTyping?: boolean }[]>([
    { role: 'bot', text: "Hello! I'm the Deep Shift AI Assistant. How can I help you explore our enterprise solutions today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const typeMessage = (fullText: string) => {
    let currentText = "";
    const index = messages.length;
    
    // Add an empty typing message first
    setMessages(prev => [...prev, { role: 'bot', text: "", isTyping: true }]);

    let charIndex = 0;
    const interval = setInterval(() => {
      if (charIndex < fullText.length) {
        currentText += fullText[charIndex];
        setMessages(prev => {
          const newMessages = [...prev];
          if (newMessages[index]) {
            newMessages[index] = { ...newMessages[index], text: currentText };
          }
          return newMessages;
        });
        charIndex++;
      } else {
        clearInterval(interval);
        setMessages(prev => {
          const newMessages = [...prev];
          if (newMessages[index]) {
            newMessages[index] = { ...newMessages[index], isTyping: false };
          }
          return newMessages;
        });
      }
    }, 20);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const responseText = await getDeepShiftAssistantResponse(userMsg);
      setIsLoading(false);
      typeMessage(responseText);
    } catch (err) {
      setIsLoading(false);
      typeMessage("I encountered a technical error connecting to our servers. Please check your connection or contact support.");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-navy text-white p-4 rounded-full shadow-2xl hover:bg-gray-800 transition-all transform hover:scale-110 flex items-center justify-center border-2 border-innovation-blue relative group"
        >
          <img src={LOGO_URL} alt="AI" className="w-6 h-6 object-contain filter brightness-0 invert" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 w-80 sm:w-96 flex flex-col h-[500px] animate-in slide-in-from-bottom-4 duration-300 overflow-hidden">
          {/* Header */}
          <div className="bg-navy p-5 flex justify-between items-center text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center p-1.5 border border-white/10">
                <img src={LOGO_URL} alt="Deep Shift AI" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-sm">Deep Shift AI</h3>
                <span className="text-[10px] text-green-400 flex items-center font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span> Lab Assistant
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 custom-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[85%] space-x-2 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-innovation-orange' : 'bg-white p-1'}`}>
                    {msg.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <img src={LOGO_URL} alt="AI" className="w-full h-full object-contain" />
                    )}
                  </div>
                  <div className={`p-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-navy text-white rounded-tr-none shadow-lg' : 'bg-white text-gray-700 shadow-md border border-gray-100 rounded-tl-none'}`}>
                    {msg.text}
                    {msg.isTyping && <span className="inline-block w-1 h-4 bg-innovation-blue ml-1 animate-pulse align-middle"></span>}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-3 bg-white p-3.5 rounded-2xl shadow-md border border-gray-100 rounded-tl-none">
                  <Loader2 className="w-4 h-4 animate-spin text-innovation-blue" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Lab is processing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Footer Input */}
          <div className="p-4 border-t border-gray-100 flex space-x-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message the lab..."
              className="flex-1 bg-gray-50 border-none focus:ring-2 focus:ring-innovation-blue/20 rounded-xl px-4 text-sm transition-all"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-navy text-white p-3 rounded-xl hover:bg-innovation-blue transition-all disabled:opacity-30 shadow-lg shadow-navy/10 active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssistantWidget;

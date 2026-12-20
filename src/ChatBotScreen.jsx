import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Loader } from 'lucide-react';

export function ChatBotScreen({ onBack, logActivity }) {
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hi! 👋 I'm your MindAware companion. I'm here to support you on your wellness journey. How can I help today?"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const isDrugRelated = (text) => {
    if (!text) return false;
    const s = text.toLowerCase().trim();
    // Only match if the message contains a full keyword (not partial)
    const keywords = [
      'drug', 'drugs', 'addiction', 'recovery', 'relapse', 'opioid', 'alcohol', 'heroin', 'meth', 'cocaine', 'sober', 'sobriety', 'craving', 'detox', 'rehab', 'overdose', 'withdrawal', 'treatment', 'therapy', 'naloxone', 'mat', 'substance use', 'support group', 'mental health', 'quit', 'recovery journey', 'life after drugs'
    ];
    return keywords.some(k => s.split(/\s+/).includes(k));
  };

  const getChatEndpoint = () => {
    // In development, use local server (npm run dev:server)
    // In production, use Firebase Cloud Functions
    if (import.meta.env.DEV) {
      return 'http://localhost:3001/chat';
    }
    // Production: Firebase Cloud Functions
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || 'your-project-id';
    return `https://us-central1-${projectId}.cloudfunctions.net/chat`;
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;


    const userMessage = inputText;
    const fallback = "[DEBUG: Fallback Triggered] I'm here to support you with drug-related concerns and recovery. Please ask something related to that so I can help you better.";

    // ABSOLUTE guarantee: fallback triggers for any unrelated topic, no backend call, only fallback message shown
    if (!isDrugRelated(userMessage)) {
      setInputText('');
      setMessages(prev => [
        ...prev,
        { from: 'user', text: userMessage },
        { from: 'bot', text: fallback }
      ]);
      return;
    }

    // Only for drug-related messages, update state and call backend
    setInputText('');
    setMessages(prev => [...prev, { from: 'user', text: userMessage }]);

    setIsLoading(true);
    try {
      const endpoint = getChatEndpoint();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.map(m => ({
            from: m.from,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response');
      }

      const data = await response.json();

      if (!data.reply) {
        throw new Error('Empty response from server');
      }

      const reply = data.reply || '';
      // Optionally, you can still check the reply for drug-relatedness if needed
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);

      // Log the conversation activity (estimate 5 minutes for tracking purposes)
      if (logActivity) {
        logActivity('chat', 'Had a conversation with MindAware companion', 'Message', 5);
      }
    } catch (error) {
      console.error('Chat error:', error);

      let errorMessage = "Sorry, I'm having trouble connecting. ";

      if (import.meta.env.DEV) {
        errorMessage += "Make sure the dev server is running (npm run dev:server)";
      } else {
        errorMessage += "Please check your internet connection and try again.";
      }

      setMessages(prev => [
        ...prev,
        {
          from: 'bot',
          text: errorMessage
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const suggestedQuestions = [
    "How can I manage cravings?",
    "I'm feeling stressed right now",
    "Tell me about healthy coping",
    "How do I stay motivated?"
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24 flex flex-col h-screen">
        {/* Header */}
        <div className="pt-6 pb-4 px-6 border-b border-white border-opacity-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">AI Companion</h1>
              <p className="text-white text-sm opacity-90">Always here to support you</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          {messages.length === 1 && (
            <div className="text-center py-8">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white opacity-50 mx-auto mb-4">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <h2 className="text-white text-lg font-semibold mb-2">How can I help?</h2>
              <p className="text-white text-sm opacity-80 mb-6">Ask me anything about wellness, mindfulness, or your recovery journey.</p>
              
              <div className="grid grid-cols-2 gap-3">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputText(q);
                    }}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-md rounded-xl p-3 text-white text-sm font-medium transition-all border border-white border-opacity-30"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex ${message.from === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-3 rounded-2xl ${
                  message.from === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white bg-opacity-20 backdrop-blur-md text-white rounded-bl-none border border-white border-opacity-30'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl rounded-bl-none p-4 border border-white border-opacity-30">
                <div className="flex gap-2 items-center">
                  <Loader className="w-4 h-4 text-white animate-spin" />
                  <p className="text-white text-sm">Thinking...</p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="px-6 pb-6 border-t border-white border-opacity-20 bg-black bg-opacity-20 backdrop-blur-md">
          <div className="flex gap-3 mt-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows="2"
              className="flex-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl px-4 py-3 text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-40 resize-none"
            />
            <button
              onClick={sendMessage}
              disabled={!inputText.trim() || isLoading}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full p-3 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white text-xs opacity-60 mt-2">Press Enter to send • Shift+Enter for new line</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

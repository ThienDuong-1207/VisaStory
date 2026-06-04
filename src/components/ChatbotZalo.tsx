'use client';

import { useState } from 'react';
import { X, Send } from 'lucide-react';

export default function ChatbotZalo() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    Array<{ id: string; type: 'bot' | 'user'; text: string }>
  >([
    {
      id: '1',
      type: 'bot',
      text: 'Xin chào! 👋 Bạn cần tư vấn về dịch vụ visa nào?',
    },
  ]);
  const [input, setInput] = useState('');

  const quickReplies = [
    'Visa Mỹ',
    'Visa Châu Âu / Châu Á',
    'Passport khẩn cấp',
  ];

  const handleQuickReply = (reply: string) => {
    setMessages([
      ...messages,
      { id: Date.now().toString(), type: 'user', text: reply },
      {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: `Cảm ơn bạn! Tôi sẽ ghi lại thông tin của bạn để tư vấn chi tiết hơn.`,
      },
    ]);
    setInput('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { id: Date.now().toString(), type: 'user', text: input },
      {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: 'Cảm ơn thông tin của bạn! Vui lòng nhấn "Mở Zalo" bên dưới để chatting với team của chúng tôi.',
      },
    ]);
    setInput('');
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-brand-zalo text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-pulse-slow"
        aria-label="Open chat"
      >
        {isOpen ? (
          <X size={24} />
        ) : (
          <svg
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-6 h-6"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
          </svg>
        )}
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-brand-zalo p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-brand-zalo font-bold text-lg">A</span>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">
                Tư vấn viên AndyVisa
              </p>
              <p className="text-white/80 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Online
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-lg p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                    msg.type === 'user'
                      ? 'bg-brand-zalo text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          {messages.length <= 2 && (
            <div className="p-4 border-t border-gray-200 space-y-2 bg-gray-50">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="w-full px-3 py-2 text-sm text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors text-left"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="border-t border-gray-200 p-3 bg-white flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-zalo/50"
            />
            <button
              type="submit"
              className="p-2 text-brand-zalo hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Send size={18} />
            </button>
          </form>

          {/* Footer */}
          <div className="p-3 bg-gray-100 border-t border-gray-200">
            <a
              href="https://zalo.me/0908881234"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block px-4 py-2 bg-brand-zalo text-white rounded-lg text-center text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Mở Zalo
            </a>
          </div>
        </div>
      )}
    </>
  );
}

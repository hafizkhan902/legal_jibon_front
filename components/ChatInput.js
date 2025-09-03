import { useState } from 'react';

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="flex items-center gap-2 p-3 sm:p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
      <textarea
        className="flex-1 resize-none rounded-xl border border-gray-300 px-3 sm:px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/30 h-14 transition-all duration-200 hover:border-gray-400 bg-gray-50 focus:bg-white text-sm sm:text-base"
        placeholder="Describe your legal situation..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        rows={1}
      />
      <button
        type="button"
        onClick={send}
        disabled={disabled}
        className="group relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand via-blue-600 to-purple-600 text-white w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg overflow-hidden"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -top-[1px] -bottom-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        
        <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-200 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

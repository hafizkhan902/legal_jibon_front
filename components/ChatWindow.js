import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

export default function ChatWindow({ messages, classification }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, classification]);

  return (
  <div className="chat-scroll bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
      {messages.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand to-purple-600 rounded-2xl mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Welcome to LegalFlow</h3>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
            Describe your legal situation and I'll help classify your case and connect you with the right legal resources in Bangladesh.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m, idx) => (
            <MessageBubble key={idx} role={m.role} text={m.content} />
          ))}
        </div>
      )}

      {classification && (
        <div className="mt-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 border-2 border-indigo-200/60 p-6 shadow-lg">
            {/* Background decorative elements */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-2 right-4 w-8 h-8 bg-purple-200/40 rounded-full blur-sm"></div>
              <div className="absolute bottom-4 left-6 w-6 h-6 bg-indigo-200/30 rounded-full blur-sm"></div>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Case Analysis Complete</h3>
                <p className="text-xs text-gray-600">Your legal matter has been classified</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 text-sm">
              <div className="space-y-1">
                <div className="text-gray-500 font-medium">Main Category</div>
                <div className="bg-white/60 rounded-lg px-3 py-2 font-semibold text-gray-800 border border-white/40">
                  {classification.main_category || '-'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-gray-500 font-medium">Sub-Category</div>
                <div className="bg-white/60 rounded-lg px-3 py-2 font-semibold text-gray-800 border border-white/40">
                  {classification.sub_category || '-'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-gray-500 font-medium">Bangladeshi Law</div>
                <div className="bg-white/60 rounded-lg px-3 py-2 font-semibold text-gray-800 border border-white/40">
                  {classification.bangladeshi_law || '-'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-gray-500 font-medium">Summary</div>
                <div className="bg-white/60 rounded-lg px-3 py-2 font-medium text-gray-800 border border-white/40 whitespace-pre-wrap">
                  {classification.summary || '-'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}

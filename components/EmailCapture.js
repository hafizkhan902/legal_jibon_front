import { useState } from 'react';

export default function EmailCapture({ onSubmit, disabled }) {
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200/50">
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 text-brand font-semibold">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Case Analysis Complete
        </div>
        <p className="text-sm text-gray-600 mt-1">Get your personalized legal summary delivered to your inbox</p>
      </div>
      
      <form onSubmit={submit}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/30 transition-all duration-200 hover:border-gray-400"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={disabled}
            required
          />
          <button 
            type="submit" 
            disabled={disabled} 
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-purple-600 text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md hover:from-blue-700 hover:to-purple-700 hover:shadow-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
          >
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {disabled ? 'Sending...' : 'Get Summary'}
          </button>
        </div>
      </form>
    </div>
  );
}

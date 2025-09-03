import { useEffect, useState } from 'react';
import ChatWindow from '@/components/ChatWindow';
import ChatInput from '@/components/ChatInput';
import EmailCapture from '@/components/EmailCapture';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function HomePage() {
  const [messages, setMessages] = useState([]); // {role: 'user'|'bot', content: string}
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [classification, setClassification] = useState(null);
  const [emailSent, setEmailSent] = useState(false);
  const [showPlans, setShowPlans] = useState(false);

  // get a server-issued session_id on first load for alignment
  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch(`${API_URL}/chat/start`, { method: 'POST' });
        const data = await res.json();
        if (data?.session_id) setSessionId(data.session_id);
      } catch (e) {
        console.error('Failed to start session', e);
        // fallback to client id if server unavailable
        setSessionId(crypto?.randomUUID?.() || Math.random().toString(36).slice(2));
      }
    };
    init();
  }, []);

  // classification and email flow enabled

  const sendTurn = async (userText) => {
    setLoading(true);
    try {
      setMessages((prev) => [...prev, { role: 'user', content: userText }]);
      const res = await fetch(`${API_URL}/chat/turn`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, user_message: userText }),
      });

      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      // expected response shape: { bot_message, classification? }
      const botMsg = data.bot_message || '…';
      setMessages((prev) => [...prev, { role: 'bot', content: botMsg }]);
      if (data.classification) {
        setClassification({
          main_category: data.classification.main_category,
          sub_category: data.classification.sub_category,
          bangladeshi_law: data.classification.bangladeshi_law,
          summary: data.classification.summary,
        });
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', content: 'Sorry, something went wrong contacting the server.' }]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const finalize = async (email) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/chat/finalize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, email }),
      });
      if (!res.ok) throw new Error('Finalize failed');
      const data = await res.json();
      if (data?.classification) {
        setClassification(data.classification);
      }
      setEmailSent(true);
    } catch (e) {
      console.error(e);
      alert('Failed to send summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-20 shadow-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-br from-brand to-purple-600 text-white flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                LegalFlow
              </h1>
              <p className="text-xs sm:text-xs text-gray-600 font-medium hidden sm:block">Legal Case Assistant for Bangladesh</p>
            </div>
          </div>
          <Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-indigo-100 via-white to-indigo-100 text-indigo-700 px-4 py-2 text-sm font-serif font-semibold shadow-md border border-indigo-200 hover:shadow-lg transform transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-100">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Login / Sign Up
          </Link>
        </div>
      </header>

  <main className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10">
        <div className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
          <ChatWindow messages={messages} classification={classification} />
          {!sessionId && (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
                Connecting to LegalFlow…
              </div>
            </div>
          )}
          {classification && !emailSent ? (
            <EmailCapture onSubmit={finalize} disabled={loading} />
          ) : null}
          <ChatInput onSend={sendTurn} disabled={loading || !sessionId} />
        </div>

        {/* Subscription Overview */}
        <section className="mt-16">
          <div className="text-center">
            <button 
              onClick={() => setShowPlans(!showPlans)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              Choose Your Plan
              <svg className={`w-4 h-4 transition-transform duration-200 ${showPlans ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          
          {showPlans && (
            <div className="mt-8 animate-in slide-in-from-top-4 duration-300">
              <div className="text-center mb-6">
                <p className="text-gray-600">Get the legal support you need with our flexible subscription options</p>
              </div>
              
              <div className="relative">
                {/* Background decorative elements */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute top-4 left-4 w-12 h-12 bg-brand/10 rounded-full blur-lg"></div>
                  <div className="absolute bottom-8 right-8 w-16 h-16 bg-purple-200/30 rounded-full blur-lg"></div>
                  <div className="absolute top-12 right-12 w-10 h-10 bg-blue-200/40 rounded-full blur-md"></div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {/* Basic Plan Bubble */}
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/15 to-purple-500/15 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-white rounded-2xl border border-gray-200 p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">Basic</h3>
                          <p className="text-xs text-gray-500">Perfect for individuals</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-5">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">AI chatbot intake summary</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Email consultation summary</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Track one active case</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Email support</span>
                        </div>
                      </div>
                      
                      <Link href="/login" className="block w-full text-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2.5 text-sm font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105">
                        Get Started
                      </Link>
                    </div>
                  </div>

                  {/* Premium Plan Bubble */}
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-white rounded-2xl border-2 border-brand p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                      {/* Popular badge */}
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-brand to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">Most Popular</span>
                      </div>
                      
                      <div className="flex items-center gap-3 mb-4 mt-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">Premium</h3>
                          <p className="text-xs text-gray-500">For professionals & teams</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-5">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Everything in Basic</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Unlimited active cases</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Team collaboration tools</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">Document upload & AI search</span>
                        </div>
                      </div>
                      
                      <Link href="/login" className="block w-full text-center rounded-xl bg-gradient-to-r from-brand to-purple-600 text-white px-4 py-2.5 text-sm font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
                        Start Premium
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="py-6 sm:py-8 text-center border-t border-gray-100 bg-white/50 backdrop-blur-sm">
        <div className="space-y-3 px-4">
          <div className="text-sm font-medium text-gray-600">© {new Date().getFullYear()} LegalFlow</div>
          <div className="flex items-center gap-3 sm:gap-6 justify-center flex-wrap">
            <a className="text-xs text-gray-500 hover:text-brand hover:underline transition-colors duration-200" href="#">Contact</a>
            <a className="text-xs text-gray-500 hover:text-brand hover:underline transition-colors duration-200" href="#">Privacy Policy</a>
            <a className="text-xs text-gray-500 hover:text-brand hover:underline transition-colors duration-200" href="#">Terms</a>
            <a className="text-xs text-gray-500 hover:text-brand hover:underline transition-colors duration-200" href="#">Legal Disclaimer</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama3-70b-8192';

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask anything about DirectTrade, pricing, onboarding, or how the beta works.' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    if (!apiKey) {
      setError('Missing VITE_GROQ_API_KEY in .env');
      return;
    }

    const newMessages = [...messages, { role: 'user', content: input.trim() }];
    setMessages(newMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.2,
          max_tokens: 300,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        throw new Error(`Groq error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || 'Sorry, I could not generate a reply.';
      setMessages([...newMessages, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error(err);
      setError('Could not reach Groq. Check API key/network and retry.');
      setMessages(newMessages);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-6 right-6 z-50 inline-flex items-center gap-2
          px-4 py-3 rounded-full bg-blue text-white font-semibold
          shadow-[0_15px_45px_rgba(59,140,248,0.35)]
          hover:-translate-y-0.5 transition-all duration-200
        "
      >
        <MessageCircle size={18} />
        Ask a Question
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 sm:items-center sm:justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-lg bg-[#0d1220] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
              <div>
                <p className="text-white font-semibold">Ask about DirectTrade</p>
                <p className="text-white/50 text-xs">Powered by Groq (LLama 3)</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto px-5 py-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-white/40">
                    {m.role === 'assistant' ? 'DirectTrade AI' : 'You'}
                  </p>
                  <div
                    className={`rounded-xl p-3 text-sm leading-relaxed ${
                      m.role === 'assistant'
                        ? 'bg-white/[0.04] border border-white/[0.06] text-white'
                        : 'bg-blue/10 border border-blue/30 text-white'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && <p className="text-white/50 text-sm">Thinking...</p>}
              {error && <p className="text-crimson text-sm">{error}</p>}
            </div>

            <form onSubmit={sendMessage} className="flex items-center gap-3 px-5 py-4 border-t border-white/8 bg-[#0b101d]">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about pricing, onboarding, delivery SLAs..."
                className="
                  flex-1 px-4 py-3 rounded-xl text-sm text-white
                  bg-white/[0.06] border border-white/[0.12]
                  focus:outline-none focus:border-blue/60 focus:bg-blue/[0.06]
                  transition-all
                "
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue text-white font-semibold disabled:opacity-60"
              >
                <Send size={16} />
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

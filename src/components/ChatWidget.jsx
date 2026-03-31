import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_MODEL = 'llama-3.3-70b-versatile';
const CHAT_SYSTEM_PROMPT = `
You are DirectTrade AI for a B2B commerce product.

Always answer in a clean, easy-to-scan format:
- Start with one short direct answer line.
- Then use 2 to 4 bullet points or numbered steps.
- Add a short heading only when helpful.
- Keep each bullet concise and practical.
- Avoid large paragraphs.
- Use plain markdown formatting with line breaks.
- Stay focused on DirectTrade, pricing, onboarding, delivery, margins, sourcing, and retail workflows.
`.trim();

async function getGroqErrorMessage(res) {
  try {
    const data = await res.json();
    const apiMessage = data?.error?.message || data?.message;
    if (apiMessage) {
      return `Groq error: ${apiMessage}`;
    }
  } catch {
    // Ignore JSON parsing issues and fall back to the HTTP status below.
  }

  return `Groq error: ${res.status} ${res.statusText}`;
}

function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }

    return <span key={index}>{part}</span>;
  });
}

function renderAssistantMessage(content) {
  const lines = content
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  const blocks = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    if (/^#{1,3}\s+/.test(line)) {
      blocks.push(
        <p key={`heading-${i}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-blue/80">
          {renderInline(line.replace(/^#{1,3}\s+/, ''))}
        </p>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [line.replace(/^[-*]\s+/, '')];
      while (i + 1 < lines.length && /^[-*]\s+/.test(lines[i + 1])) {
        i += 1;
        items.push(lines[i].replace(/^[-*]\s+/, ''));
      }

      blocks.push(
        <ul key={`ul-${i}`} className="space-y-2 pl-5 list-disc marker:text-blue/80">
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [line.replace(/^\d+\.\s+/, '')];
      while (i + 1 < lines.length && /^\d+\.\s+/.test(lines[i + 1])) {
        i += 1;
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
      }

      blocks.push(
        <ol key={`ol-${i}`} className="space-y-2 pl-5 list-decimal marker:text-blue/80">
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="leading-6 text-white/95">
        {renderInline(line)}
      </p>,
    );
  }

  return <div className="space-y-3">{blocks}</div>;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask anything about DirectTrade, pricing, onboarding, or how the beta works.' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  const model = import.meta.env.VITE_GROQ_MODEL || DEFAULT_MODEL;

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
          model,
          temperature: 0.2,
          max_completion_tokens: 300,
          messages: [
            { role: 'system', content: CHAT_SYSTEM_PROMPT },
            ...newMessages.map(m => ({ role: m.role, content: m.content })),
          ],
        }),
      });

      if (!res.ok) {
        throw new Error(await getGroqErrorMessage(res));
      }

      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || 'Sorry, I could not generate a reply.';
      setMessages([...newMessages, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Could not reach Groq. Check API key/network and retry.');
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
                    {m.role === 'assistant' ? renderAssistantMessage(m.content) : m.content}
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

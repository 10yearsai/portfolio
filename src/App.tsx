import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Code2, Cpu, Github, Linkedin, Mail, MessageSquare, Send, Sparkles, X } from 'lucide-react';

const SKILLS = [
  'Machine Learning', 'Deep Learning', 'LLMs', 'Prompt Engineering',
  'Python', 'TypeScript', 'React', 'Node.js',
  'Data Science', 'MLOps', 'Computer Vision', 'NLP',
];

const PROJECTS = [
  {
    title: 'AI-Powered Portfolio',
    description: 'This interactive portfolio built with React, Tailwind CSS, and Gemini AI to answer questions about my work.',
    tech: ['React', 'TypeScript', 'Gemini AI', 'Tailwind CSS'],
    icon: <Brain className="w-6 h-6" />,
  },
  {
    title: 'LLM Fine-tuning Pipeline',
    description: 'End-to-end pipeline for fine-tuning large language models on domain-specific datasets.',
    tech: ['Python', 'PyTorch', 'Hugging Face', 'MLflow'],
    icon: <Cpu className="w-6 h-6" />,
  },
  {
    title: 'Intelligent Code Assistant',
    description: 'VS Code extension that uses AI to suggest context-aware code completions and explanations.',
    tech: ['TypeScript', 'LangChain', 'OpenAI', 'VS Code API'],
    icon: <Code2 className="w-6 h-6" />,
  },
];

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function ChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I\'m an AI assistant powered by Gemini. Ask me anything about this portfolio, AI topics, or anything else!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    const nextMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([...nextMessages, { role: 'assistant', content: data.response ?? 'No response.' }]);
    } catch {
      setMessages([...nextMessages, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col"
        style={{ height: '520px' }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Sparkles className="w-5 h-5 text-violet-400" />
            AI Assistant (Gemini)
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/10 text-gray-200'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/10 rounded-2xl px-4 py-3">
                <span className="inline-flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-4 border-t border-white/10 flex gap-3">
          <input
            className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-violet-500 transition-colors"
            placeholder="Ask me anything..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-4 py-2.5 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-gray-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-violet-400 tracking-tight text-lg">10YearsAI</span>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <button
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Ask AI
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        {/* Hero */}
        <section id="about" className="py-20 flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-violet-400 font-semibold uppercase tracking-widest text-sm mb-3">AI Engineer & Researcher</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              Building the future<br />with <span className="text-violet-400">AI</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-xl leading-relaxed">
              10 years of experience building machine learning systems, large language models,
              and AI-powered products. Passionate about making AI accessible and useful.
            </p>
            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setChatOpen(true)}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <MessageSquare className="w-5 h-5" /> Chat with AI
              </button>
              <a
                href="#projects"
                className="flex items-center gap-2 border border-white/10 hover:border-white/30 text-gray-300 font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                View Work
              </a>
            </div>
          </motion.div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 border-t border-white/5">
          <h2 className="text-3xl font-bold mb-10">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 border border-white/10 text-gray-300 px-4 py-2 rounded-full text-sm font-medium hover:border-violet-500/50 hover:text-white transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 border-t border-white/5">
          <h2 className="text-3xl font-bold mb-10">Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 transition-colors flex flex-col gap-4"
              >
                <div className="text-violet-400">{project.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs bg-violet-900/40 text-violet-300 px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 border-t border-white/5">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-400 mb-8">Open to collaborations, research projects, and interesting conversations about AI.</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:hello@10yearsai.com"
              className="flex items-center gap-2 border border-white/10 hover:border-white/30 text-gray-300 px-5 py-3 rounded-xl transition-colors text-sm font-medium"
            >
              <Mail className="w-4 h-4" /> Email
            </a>
            <a
              href="https://github.com/10yearsai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/10 hover:border-white/30 text-gray-300 px-5 py-3 rounded-xl transition-colors text-sm font-medium"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/10 hover:border-white/30 text-gray-300 px-5 py-3 rounded-xl transition-colors text-sm font-medium"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Chat modal */}
      {chatOpen && <ChatModal onClose={() => setChatOpen(false)} />}
    </div>
  );
}

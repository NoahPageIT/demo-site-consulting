import { useState, useEffect } from 'react'
import './App.css'

const SERVICES = [
  {
    icon: '⚡',
    title: 'AI Workflow Automation',
    price: 'From $2,500',
    desc: 'Connect your tools, eliminate manual work. CRM updates, email sequences, reporting - all automated.',
    bullets: ['Custom trigger.dev pipelines', 'Gmail, Drive, Slack integration', 'Delivered in 5-7 days'],
  },
  {
    icon: '🛡️',
    title: 'AI Security Audit',
    price: 'From $5,000',
    desc: 'We test your AI systems against OWASP LLM Top 10 before attackers do.',
    bullets: ['Prompt injection testing', 'Data leakage analysis', 'Full written report + debrief'],
  },
  {
    icon: '🤖',
    title: 'Custom AI Integration',
    price: 'From $7,500',
    desc: 'Claude, GPT, or open-source models wired into your product or internal tools.',
    bullets: ['API design & implementation', 'RAG pipelines & fine-tuning', 'Ongoing retainer available'],
  },
]

const PROCESS = [
  { n: '01', title: 'Discovery Call', desc: 'Free 20-minute call to understand your goals, stack, and timeline.' },
  { n: '02', title: 'Scoped Proposal', desc: 'Fixed-price proposal delivered within 24 hours. No hourly surprises.' },
  { n: '03', title: 'Build & Deliver', desc: 'We build, test, and hand off with documentation. You stay informed daily.' },
  { n: '04', title: 'Support', desc: 'One month of free support post-delivery. Retainer available after that.' },
]

const FAQS = [
  { q: 'How quickly can you start?', a: 'Typically within 3-5 business days of signing the proposal. Rush projects available.' },
  { q: 'Do you work with non-technical teams?', a: 'Yes - most of our clients have no in-house engineers. We handle everything and explain it in plain language.' },
  { q: 'What if I need changes after delivery?', a: 'Minor adjustments within scope are included. Larger changes are quoted separately, no surprises.' },
  { q: 'Can I see examples of past work?', a: 'Absolutely - we share relevant case studies and a live demo on the discovery call.' },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const api = import.meta.env.VITE_CONTACT_API || 'http://localhost:3007/api/contact'
      await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'Nexus AI Consulting' }),
      })
    } catch {}
    setSent(true)
  }

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="font-sans text-zinc-800 bg-white">

      {/* NAV */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-zinc-950/95 backdrop-blur shadow-lg' : 'bg-zinc-950'}`}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-bold text-xl text-white">
            <span className="text-violet-400 text-2xl">◈</span> Nexus AI
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">{l.label}</a>
            ))}
            <a href="#contact" className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
              Book Discovery Call
            </a>
          </div>
          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-zinc-800 px-4 pb-4 space-y-3">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-zinc-300 py-1">{l.label}</a>
            ))}
            <a href="#contact" className="block bg-violet-600 text-white text-sm font-semibold px-4 py-2 rounded-full text-center">Book Discovery Call</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-16 bg-zinc-950 text-white min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,0.15),transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" /> AI Automation + Security Audits
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 max-w-4xl mx-auto">
            Build Faster.<br />
            <span className="text-violet-400">Stay Secure.</span>
          </h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            We build AI automations that save your team 10+ hours a week, and audit your AI systems before attackers find the holes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="#contact" className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors">
              Book a Free Discovery Call
            </a>
            <a href="#services" className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors">
              See Services
            </a>
          </div>
          <div className="flex flex-wrap gap-8 justify-center text-sm text-zinc-500">
            <span>✓ Fixed-price projects</span>
            <span>✓ Delivered in days, not months</span>
            <span>✓ Free 20-min discovery call</span>
            <span>✓ 1 month support included</span>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF BAR */}
      <div className="bg-zinc-900 border-y border-zinc-800 py-4">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-400">
          <span>Trusted by <strong className="text-white">40+</strong> businesses</span>
          <span className="hidden md:block text-zinc-700">|</span>
          <span><strong className="text-white">$2M+</strong> in client value delivered</span>
          <span className="hidden md:block text-zinc-700">|</span>
          <span>Average delivery: <strong className="text-white">6 days</strong></span>
          <span className="hidden md:block text-zinc-700">|</span>
          <span><strong className="text-yellow-400">★★★★★</strong> 4.9 on Upwork</span>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-3">What We Do</h2>
            <p className="text-zinc-500 text-lg max-w-xl mx-auto">Three focused services. Fixed scope. Real results.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map(s => (
              <div key={s.title} className="rounded-2xl border border-zinc-200 p-8 hover:border-violet-300 hover:shadow-lg transition-all group">
                <div className="text-4xl mb-4">{s.icon}</div>
                <div className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-2">{s.price}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-violet-700 transition-colors">{s.title}</h3>
                <p className="text-zinc-500 text-sm mb-5 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2 text-sm text-zinc-600">
                      <span className="text-violet-500 mt-0.5">✓</span> {b}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="mt-6 block text-center bg-zinc-950 hover:bg-violet-700 text-white text-sm font-semibold py-2.5 rounded-full transition-colors">
                  Get a Quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-24 bg-zinc-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-3">How It Works</h2>
            <p className="text-zinc-500 text-lg">From first call to delivery, here's exactly what to expect.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS.map((p, i) => (
              <div key={p.n} className="relative">
                {i < PROCESS.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-full w-full h-px bg-zinc-200 z-0" style={{ width: 'calc(100% - 2rem)' }} />
                )}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-full bg-violet-100 border-2 border-violet-200 flex items-center justify-center text-violet-700 font-extrabold text-lg mb-4">
                    {p.n}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-3">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="border border-zinc-200 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors">
                  {f.q}
                  <span className="text-violet-500 text-lg ml-4">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-zinc-500 text-sm leading-relaxed border-t border-zinc-100">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-zinc-950 text-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-extrabold mb-4">Ready to Start?</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Book a free 20-minute discovery call. We'll listen to your problem, tell you if we can solve it, and give you a ballpark before you commit to anything.
            </p>
            <div className="space-y-4 text-zinc-300">
              <div className="flex items-center gap-3"><span>✉️</span><span>hello@nexusai.dev</span></div>
              <div className="flex items-center gap-3"><span>⚡</span><span>Responses within 2 business hours</span></div>
              <div className="flex items-center gap-3"><span>🌍</span><span>Remote-only, working with clients worldwide</span></div>
            </div>
            <div className="mt-8 p-5 bg-white/5 border border-white/10 rounded-xl text-sm text-zinc-400 leading-relaxed">
              "They automated our entire client onboarding in a week. What used to take 4 hours now takes zero."
              <div className="mt-2 font-semibold text-white">- Sarah M., Ops Director</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8">
            {sent ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-bold text-xl text-green-700">Message Received!</h3>
                <p className="text-zinc-500 text-sm mt-2">Expect a reply within 2 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-zinc-800">
                <h3 className="font-bold text-xl text-zinc-900 mb-2">Book Your Free Call</h3>
                {[['name','Your Name','text',true],['email','Email','email',true],['company','Company (optional)','text',false]].map(([k,ph,t,req]) => (
                  <div key={String(k)}>
                    <input required={!!req} type={String(t)} placeholder={String(ph)}
                      value={form[String(k)]} onChange={e => setForm(f => ({ ...f, [String(k)]: e.target.value }))}
                      className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500 placeholder-zinc-400" />
                  </div>
                ))}
                <textarea rows={4} placeholder="What are you trying to automate or secure?"
                  value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-violet-500 placeholder-zinc-400 resize-none" />
                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3.5 rounded-full transition-colors">
                  Book Free Discovery Call
                </button>
                <p className="text-xs text-zinc-400 text-center">No commitment. We'll tell you upfront if we're not the right fit.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-zinc-500 py-8 text-center text-sm">
        <div className="max-w-6xl mx-auto px-4">
          <p className="font-bold text-white text-lg mb-1"><span className="text-violet-400">◈</span> Nexus AI Consulting</p>
          <p>AI Automation · Security Audits · Custom Integrations</p>
          <p className="mt-2 text-zinc-600 text-xs">© {new Date().getFullYear()} Nexus AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

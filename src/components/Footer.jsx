import React, { useState, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Copy, Check } from 'lucide-react';
import gsap from 'gsap';

export default function Footer() {
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
        throw new Error('The contact service is unavailable. Please email me directly.');
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Your message could not be sent. Please try again.');
      }

      setFormStatus({ type: 'success', message: result.message });
      setFormData({ name: '', email: '', message: '', website: '' });
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Your message could not be sent. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="connect"
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'transparent',
        padding: 'clamp(16px, 4vw, 40px)',
        boxSizing: 'border-box'
      }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() =>
          gsap.to(cardRef.current, { scale: 1.01, y: -5, duration: 0.4, ease: 'power3.out' })
        }
        onMouseLeave={() =>
          gsap.to(cardRef.current, { scale: 1, y: 0, duration: 0.4, ease: 'power3.out' })
        }
        style={{
          background: 'transparent',
          width: '100%',
          maxWidth: '1100px',
          minWidth: 0,
          padding: 'clamp(24px, 5vw, 50px)',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '36px',
          borderRadius: '24px',
          border: '1px solid #232329',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '36px' }}>
          <div style={{ maxWidth: '100%', minWidth: 0 }}>
            <h2 style={{ fontSize: 'clamp(2rem, 9vw, 3.2rem)', fontWeight: 800, lineHeight: '1.1', textTransform: 'uppercase', margin: 0 }}>
              LET’S BUILD <br />
              <span style={{ display: 'block', fontFamily: 'serif', fontStyle: 'italic', margin: '10px 0', color: '#B8ADFF' }}>
                SOMETHING
              </span>
              UNREAL
            </h2>
            <p style={{ marginTop: '20px', color: '#A1A1AA', fontSize: '1rem', maxWidth: '340px' }}>
              {portfolioData.personal.status}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', width: '100%', maxWidth: '450px', minWidth: 0 }}>
            {portfolioData.socials.map((soc, idx) => (
              <a
                key={idx}
                href={soc.url}
                target={soc.url.startsWith('http') ? '_blank' : undefined}
                rel={soc.url.startsWith('http') ? 'noreferrer' : undefined}
                style={{
                  minWidth: 'min(180px, 100%)',
                  padding: '12px 18px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  color: 'white',
                  fontWeight: 700,
                  border: '1px solid #232329',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.015)',
                  cursor: 'pointer',
                  flex: '1 1 auto',
                  transition: 'all 0.3s',
                  boxSizing: 'border-box'
                }}
                className="hover:bg-white/[0.04] hover:border-[#2E2E35]"
              >
                {soc.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#71717A', textTransform: 'uppercase', marginBottom: '16px' }}>
            Send a message
          </div>
          <form onSubmit={handleContactSubmit} style={{ display: 'grid', gap: '14px' }}>
            <label style={{ display: 'grid', gap: '7px', color: '#A1A1AA', fontSize: '0.85rem' }}>
              Your name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                className="w-full rounded-xl border border-[#232329] bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-[rgba(139,124,246,0.6)]"
              />
            </label>
            <label style={{ display: 'grid', gap: '7px', color: '#A1A1AA', fontSize: '0.85rem' }}>
              Your email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                required
                maxLength={254}
                autoComplete="email"
                className="w-full rounded-xl border border-[#232329] bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-[rgba(139,124,246,0.6)]"
              />
            </label>
            <label style={{ display: 'grid', gap: '7px', color: '#A1A1AA', fontSize: '0.85rem' }}>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                required
                minLength={10}
                maxLength={5000}
                rows={4}
                className="w-full resize-y rounded-xl border border-[#232329] bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-[rgba(139,124,246,0.6)]"
              />
            </label>
            <div aria-hidden="true" style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
              <label>
                Leave this field empty
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(event) => setFormData({ ...formData, website: event.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-fit rounded-xl bg-[#F4F4F5] px-5 py-3 text-sm font-bold text-[#09090B] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
            {formStatus.message && (
              <p
                role={formStatus.type === 'error' ? 'alert' : 'status'}
                style={{ margin: 0, color: formStatus.type === 'error' ? '#fca5a5' : '#6ee7b7' }}
              >
                {formStatus.message}
              </p>
            )}
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#71717A', textTransform: 'uppercase' }}>
            Secure Connection Channel
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              style={{
                fontSize: 'clamp(1.05rem, 5vw, 2.2rem)',
                fontWeight: 700,
                color: '#FAFAFA',
                textDecoration: 'none',
                wordBreak: 'break-all',
                minWidth: 0
              }}
              className="hover:text-[#8B7CF6] transition-colors"
            >
              {portfolioData.personal.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className={`px-5 py-2.5 rounded-xl border text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 ${
                copied
                  ? 'border-emerald-400 text-emerald-400 bg-emerald-500/10'
                  : 'border-[#232329] bg-white/[0.015] hover:bg-white/[0.04] hover:border-[#2E2E35] text-[#A1A1AA] hover:text-white'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
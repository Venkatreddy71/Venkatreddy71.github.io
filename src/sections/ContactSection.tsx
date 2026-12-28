import { useState } from 'react';
import { Check, Copy, Download, Mail, Send, Code2 } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API is restricted
      const input = document.createElement('input');
      input.value = PROFILE.links.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Recruiter / Engineer'}`
    );
    const bodyText = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
    const mailBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PROFILE.links.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Direct Contact & Availability */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Contact</p>
                <h2
                  id="contact-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  Let&apos;s Connect
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.availability.details}
                </p>
              </div>

              {/* Email Copy Card */}
              <div className="surface-card rounded-2xl p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {PROFILE.links.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
                <p aria-live="polite" className="sr-only">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </p>
              </div>

              {/* Social & Resume Links */}
              <div className="flex flex-wrap gap-2.5">
                <MagneticButton>
                  <a
                    href={PROFILE.resume.url}
                    download={PROFILE.resume.filename}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--cta-border)] bg-[var(--cta-bg)] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--cta-bg-hover)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </MagneticButton>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                {PROFILE.links.linkedinVerified && PROFILE.links.linkedin && (
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                )}

                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>

            {/* Transparent Mailto Draft Composer */}
            <div className="lg:col-span-6">
              <form onSubmit={handleComposeMailto} className="surface-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                    <Mail className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <span>Draft Email Message</span>
                  </h3>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    Email Draft
                  </span>
                </div>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Your Name / Organization
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Recruiter at Acme Tech"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Engineering Internship / 2027 Role"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your note here—clicking below launches your email client with this pre-filled draft."
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose in Email App</span>
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

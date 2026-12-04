import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (emailAddress: string) => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: 'error',
        text: 'Please fill in all fields before submitting.',
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: `Thank you for your message, ${trimmedName}.`,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  const hasError = feedback?.type === 'error';

  return (
    <section
      className="py-16 md:py-24 border-t border-outline-variant/20"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="mb-10">
        <span className="font-mono text-[12px] leading-[16px] font-medium text-secondary uppercase tracking-wider">
          05 / Get In Touch
        </span>
        <h2
          id="contact-heading"
          className="font-display text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-semibold text-on-surface mt-2"
        >
          Contact
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4 min-w-0">
          <p className="font-body text-[16px] leading-[26px] text-on-surface-variant mb-6">
            Feel free to reach out for internship opportunities, project collaborations, or technical discussions.
          </p>

          {CONTACT_CHANNELS.map((channel) => {
            const Icon =
              channel.id === 'email' ? Mail : channel.id === 'github' ? Github : Linkedin;
            return (
              <div
                key={channel.id}
                className="flex items-center justify-between gap-3 p-4 rounded-xl bg-surface-container border border-outline-variant/20 hover:border-secondary/40 transition-all duration-200 min-w-0"
              >
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
                >
                  <div className="p-2.5 rounded-lg bg-secondary/10 text-secondary border border-secondary/20 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant">
                      {channel.label}
                    </p>
                    <p className="font-body text-[14px] leading-[22px] text-on-surface truncate">
                      {channel.displayValue}
                    </p>
                  </div>
                </a>

                {channel.id === 'email' && (
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(channel.displayValue)}
                    aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg bg-surface-container-high border border-outline-variant/30 text-on-surface-variant hover:text-primary font-mono text-[11px] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                        <span className="text-secondary">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-surface-container rounded-xl p-5 sm:p-6 md:p-8 border border-outline-variant/20 min-w-0">
          <form className="space-y-5" id="contact-form" noValidate onSubmit={handleSubmit}>
            <div>
              <label
                className="block font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant mb-2"
                htmlFor="contact-name"
              >
                Name
              </label>
              <input
                autoComplete="name"
                aria-invalid={hasError && !name.trim() ? true : undefined}
                aria-describedby={feedback ? 'form-feedback' : undefined}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-on-surface placeholder-outline font-body text-[14px] leading-[22px] focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200"
                id="contact-name"
                name="name"
                placeholder="Your name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label
                className="block font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant mb-2"
                htmlFor="contact-email"
              >
                Email
              </label>
              <input
                autoComplete="email"
                aria-invalid={hasError ? true : undefined}
                aria-describedby={feedback ? 'form-feedback' : undefined}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-on-surface placeholder-outline font-body text-[14px] leading-[22px] focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200"
                id="contact-email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                className="block font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant mb-2"
                htmlFor="contact-message"
              >
                Message
              </label>
              <textarea
                aria-invalid={hasError && !message.trim() ? true : undefined}
                aria-describedby={feedback ? 'form-feedback' : undefined}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-on-surface placeholder-outline font-body text-[14px] leading-[22px] focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200"
                id="contact-message"
                name="message"
                placeholder="Write your message..."
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] w-full sm:w-auto rounded-lg bg-primary-container text-on-primary-container font-mono text-[14px] leading-[20px] tracking-[0.02em] font-medium hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer whitespace-nowrap shrink-0"
                type="submit"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              {feedback && (
                <p
                  aria-live="polite"
                  className={`font-body text-[14px] leading-[22px] ${
                    feedback.type === 'error' ? 'text-error' : 'text-secondary'
                  }`}
                  id="form-feedback"
                  role="status"
                >
                  {feedback.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

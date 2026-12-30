import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CHECKBOX_OPTIONS } from '../data/studioData';

interface ContactProps {
  selectedServices: string[];
  onToggleService: (serviceValue: string) => void;
  onClearServices: () => void;
}

export function Contact({
  selectedServices,
  onToggleService,
  onClearServices,
}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const chosen = selectedServices.join(', ');
    setStatusMessage(
      chosen
        ? `Thank you, ${name.trim()} — your inquiry regarding ${chosen} has been noted.`
        : `Thank you, ${name.trim()} — we will get back to you within 24 hours.`
    );

    setName('');
    setEmail('');
    setBrief('');
    onClearServices();
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
          <div>
            <span className="text-[0.72rem] font-medium tracking-[0.16em] text-muted uppercase">
              Contact
            </span>
          </div>

          <div className="max-w-[640px]">
            <h2 className="mb-3 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.015em] text-ink">
              Let&rsquo;s discuss what you&rsquo;re building next.
            </h2>
            <p className="mb-9 text-[0.93rem] font-light text-muted">
              Select the area(s) you need support with and share a brief note.
            </p>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_CHECKBOX_OPTIONS.map((option) => {
                  const checked = selectedServices.includes(option.value);

                  return (
                    <label
                      key={option.value}
                      className="cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        name="service"
                        value={option.value}
                        checked={checked}
                        onChange={() => onToggleService(option.value)}
                        className="sr-only"
                      />
                      <span
                        className={`inline-block rounded-full border px-4 py-2 text-[0.78rem] font-normal transition-all duration-200 ${
                          checked
                            ? 'border-ink bg-ink text-canvas'
                            : 'border-hairline text-muted hover:border-ink hover:text-ink'
                        }`}
                      >
                        {option.label}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-0 border-b border-hairline bg-transparent py-3 text-[0.92rem] font-light text-ink placeholder:text-muted/75 focus:border-ink focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full border-0 border-b border-hairline bg-transparent py-3 text-[0.92rem] font-light text-ink placeholder:text-muted/75 focus:border-ink focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-brief" className="sr-only">
                  Project brief
                </label>
                <textarea
                  id="contact-brief"
                  rows={3}
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell us about your project, timeline, or goals..."
                  className="w-full resize-none border-0 border-b border-hairline bg-transparent py-3 text-[0.92rem] font-light text-ink placeholder:text-muted/75 focus:border-ink focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink bg-ink px-6 py-2.5 text-[0.72rem] font-medium tracking-[0.1em] text-canvas uppercase transition-opacity duration-200 hover:opacity-85"
                >
                  <span>Send Inquiry</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </button>

                {statusMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-[0.83rem] font-light text-muted"
                  >
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CheckCircle2, CreditCard, Instagram, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { salonInfo } from '../data/siteData';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    topic: 'Service & Pricing Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    salonInfo.whatsappMessage
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1B1917] sm:text-5xl">
            Contact {salonInfo.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C554E] sm:text-base">
            Reach out directly by phone or WhatsApp for appointments, bridal enquiries, or
            treatment details, or send a message using the demo enquiry form below.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={salonInfo.phoneHref}
              className="flex items-start gap-4 rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs transition hover:border-[#B88B4A]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#163A6B] text-[#D8B782]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                  Phone
                </p>
                <p className="mt-1 text-lg font-semibold text-[#1B1917] tabular-nums">
                  {salonInfo.phoneDisplay}
                </p>
                <p className="text-xs text-[#5C554E]">Available Tue–Sun, 12:00 PM – 8:00 PM</p>
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs transition hover:border-[#B88B4A]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#163A6B] text-[#D8B782]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                  WhatsApp
                </p>
                <p className="mt-1 text-lg font-semibold text-[#1B1917] tabular-nums">
                  +91 {salonInfo.phoneDisplay}
                </p>
                <p className="text-xs text-[#5C554E]">Tap to open instant WhatsApp chat</p>
              </div>
            </a>

            <a
              href={salonInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs transition hover:border-[#B88B4A]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#163A6B] text-[#D8B782]">
                <Instagram className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                  Instagram
                </p>
                <p className="mt-1 text-lg font-semibold text-[#1B1917]">
                  {salonInfo.instagramHandle}
                </p>
                <p className="text-xs text-[#5C554E]">Handle shown on salon signboard &amp; photos</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-dashed border-[#B88B4A] bg-[#F2EAE0]/70 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8DDD0] text-[#163A6B]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                  Email (Placeholder)
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1B1917]">
                  {salonInfo.email}
                </p>
                <p className="text-xs text-[#5C554E]">
                  No email listed on Google Maps — editable in <code className="text-[11px]">siteData.js</code>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#163A6B]">
                <CreditCard className="h-4 w-4 text-[#B88B4A]" />
                Accepted at Parlour
              </div>
              <p className="mt-2 text-sm text-[#5C554E]">
                {salonInfo.paymentsAccepted.join(' · ')}
              </p>
            </div>
          </div>

          {/* Demo Contact Form */}
          <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917] sm:text-3xl">
                Send an Enquiry
              </h2>
              <span className="rounded-full border border-[#B88B4A]/50 bg-[#F2EAE0] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#163A6B]">
                Demo Form
              </span>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#163A6B]/25 bg-[#E9EFF7] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#163A6B]" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#163A6B]">
                      Enquiry Recorded (Demo Mode)
                    </h3>
                    <p className="mt-1 text-sm text-[#5C554E]">
                      Thank you, <strong>{formState.name}</strong>. Because this is a static
                      demo site without a backend server, please tap WhatsApp or Call{' '}
                      <strong>{salonInfo.phoneDisplay}</strong> for an immediate live response.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0]"
                      >
                        Message on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({
                            name: '',
                            phone: '',
                            topic: 'Service & Pricing Enquiry',
                            message: '',
                          });
                        }}
                        className="rounded-full border border-[#163A6B] px-4 py-2 text-xs font-semibold text-[#163A6B]"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Ayesha Khan"
                      className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="e.g. 98200 00000"
                      className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={formState.topic}
                    onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                  >
                    <option>Service &amp; Pricing Enquiry</option>
                    <option>Bridal &amp; Party Package Consultation</option>
                    <option>Korean Rice Facial / Hydra Facial</option>
                    <option>Hair &amp; Skin Appointment</option>
                    <option>Other Question</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share your preferred date, service, or question..."
                    className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-sm transition hover:bg-[#0E2546]"
                >
                  <Send className="h-3.5 w-3.5 text-[#D8B782]" />
                  Submit Demo Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

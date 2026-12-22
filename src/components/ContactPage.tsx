import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Globe, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../data/storeConfig';
import { Reveal } from './Reveal';

const SUBJECT_OPTIONS = [
  'Product Information',
  'Price Inquiry',
  'Order Information',
  'Other Question',
] as const;

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState('');

  const directWhatsApp = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.brandName}, I have a question and would like to chat with your team.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before sending on WhatsApp.');
      return;
    }
    setError('');

    const formatted = [
      `Hello ${STORE_CONFIG.brandName},`,
      '',
      `Name: ${name.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Subject: ${subject}`,
      '',
      `Message:`,
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    const url = buildWhatsAppUrl(formatted);
    setGeneratedUrl(url);
    setSubmitted(true);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="bg-[#071226] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#22D3EE] mb-2">
            Direct Store Support
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Contact Us
          </h1>
          <p className="text-base text-[#CBE6FA] max-w-2xl leading-relaxed">
            We are here to help you. Get in touch with Hammad Riaz Electronics.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal variant="up">
            <a
              href={`tel:${STORE_CONFIG.displayPhone.replace(/\s+/g, '')}`}
              className="group block h-full bg-white rounded-xl border border-[#DCE8F5] p-6 hover:-translate-y-1 hover:border-[#06B6D4] hover:shadow-[0_14px_30px_-12px_rgba(7,18,38,0.12)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] group-hover:bg-[#0B1D3A] group-hover:text-[#22D3EE] transition-colors flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#0B1D3A] mb-1">
                Call Us
              </h2>
              <p className="text-sm font-medium text-[#0891B2] tabular-nums mb-1">
                {STORE_CONFIG.displayPhone}
              </p>
              <p className="text-xs text-[#627B98]">
                Configurable store phone number for calls and WhatsApp.
              </p>
            </a>
          </Reveal>

          <Reveal variant="up" delay={75}>
            <a
              href={`mailto:${STORE_CONFIG.email}`}
              className="group block h-full bg-white rounded-xl border border-[#DCE8F5] p-6 hover:-translate-y-1 hover:border-[#06B6D4] hover:shadow-[0_14px_30px_-12px_rgba(7,18,38,0.12)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] group-hover:bg-[#0B1D3A] group-hover:text-[#22D3EE] transition-colors flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#0B1D3A] mb-1">
                Email Us
              </h2>
              <p className="text-sm font-medium text-[#0891B2] break-all mb-1">
                {STORE_CONFIG.email}
              </p>
              <p className="text-xs text-[#627B98]">
                Reach us anytime for product questions or inquiries.
              </p>
            </a>
          </Reveal>

          <Reveal variant="up" delay={150}>
            <div className="h-full bg-white rounded-xl border border-[#DCE8F5] p-6">
              <div className="w-12 h-12 rounded-xl bg-[#E8F4FC] text-[#0891B2] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#0B1D3A] mb-1">
                Our Location
              </h2>
              <p className="text-sm font-medium text-[#0891B2] mb-1">
                {STORE_CONFIG.location}
              </p>
              <p className="text-xs text-[#627B98]">
                Serving customers in {STORE_CONFIG.location} and nearby areas.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Details + WhatsApp Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Summary */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#DCE8F5] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#0891B2] mb-1">
                  Store Directory
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071226]">
                  Contact Information
                </h2>
              </div>

              <dl className="space-y-4 divide-y divide-[#E8F1FA]">
                <div className="pt-1 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#0891B2] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs text-[#627B98]">Phone Number</dt>
                    <dd className="text-sm font-semibold text-[#0B1D3A] tabular-nums">
                      {STORE_CONFIG.displayPhone}
                    </dd>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#0891B2] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs text-[#627B98]">Email Address</dt>
                    <dd className="text-sm font-semibold text-[#0B1D3A] break-all">
                      {STORE_CONFIG.email}
                    </dd>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#0891B2] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs text-[#627B98]">Location</dt>
                    <dd className="text-sm font-semibold text-[#0B1D3A]">
                      {STORE_CONFIG.location}
                    </dd>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <Globe className="w-4 h-4 text-[#0891B2] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs text-[#627B98]">Website Name</dt>
                    <dd className="text-sm font-semibold text-[#0B1D3A]">
                      {STORE_CONFIG.websiteLabel}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Contact Form -> Opens WhatsApp */}
          <Reveal variant="right" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#DCE8F5] p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div>
                <p className="text-sm font-semibold text-[#0891B2] mb-1">
                  Send an Inquiry
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071226]">
                  Message Us on WhatsApp
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B1D3A] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm text-[#0B1D3A] placeholder:text-[#7A92AD] focus:bg-white focus:border-[#06B6D4] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B1D3A] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm text-[#0B1D3A] placeholder:text-[#7A92AD] focus:bg-white focus:border-[#06B6D4] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0B1D3A] mb-1.5"
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm text-[#0B1D3A] focus:bg-white focus:border-[#06B6D4] focus:outline-none transition-colors"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B1D3A] mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Write your product inquiry, question, or order details..."
                  className="w-full p-3.5 rounded-lg bg-[#F4F8FC] border border-[#DCE8F5] text-sm text-[#0B1D3A] placeholder:text-[#7A92AD] focus:bg-white focus:border-[#06B6D4] focus:outline-none transition-colors resize-y"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-red-600" role="alert">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#0E7490] bg-[#E8F4FC] rounded-lg px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>WhatsApp message is ready.</span>
                  </div>
                  {generatedUrl && (
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline hover:text-[#0B1D3A]"
                    >
                      Open WhatsApp
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0B1D3A] hover:bg-[#0891B2] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Message on WhatsApp</span>
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Dedicated WhatsApp Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <Reveal variant="zoom">
          <div className="rounded-2xl bg-[#071226] text-white px-6 sm:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-[#22D3EE] mb-1.5">
                Quick Response Support
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Prefer to Message Directly on WhatsApp?
              </h2>
              <p className="text-sm sm:text-base text-[#CBE6FA]">
                Start a conversation with {STORE_CONFIG.brandName} for prices, stock
                updates, and orders.
              </p>
            </div>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#22D3EE] text-[#050D1C] text-sm font-semibold hover:bg-[#06B6D4] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat With Us</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

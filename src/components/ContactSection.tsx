import React, { useState } from 'react';
import { DollarSign, CloudUpload, CheckCircle2 } from 'lucide-react';

interface SavedMessage {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  budget: string;
  message: string;
  fileName: string;
  date: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    budget: '',
    message: '',
    fileName: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.subject) return;

    const existing: SavedMessage[] = JSON.parse(
      localStorage.getItem('drake_messages') || '[]'
    );
    const updated = [
      { ...form, date: new Date().toLocaleString() },
      ...existing,
    ];
    localStorage.setItem('drake_messages', JSON.stringify(updated));

    setForm({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      budget: '',
      message: '',
      fileName: '',
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 pb-28">
      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
        <DollarSign size={13} />
        <span>CONTACT</span>
      </div>

      {/* Heading & Direct Email */}
      <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-5">
        Let&apos;s Work <span className="text-[#28E98C]">Together!</span>
      </h2>
      <p className="text-xl text-white mb-12">bhadkoliyajbrijesh@gmail.com</p>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-9">
        {/* Row 1: Full Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
              FULL NAME <span className="text-[#FF4D4D]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Your Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full bg-transparent text-white placeholder-[#666666] text-base py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
              EMAIL <span className="text-[#FF4D4D]">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="Your email adress"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent text-white placeholder-[#666666] text-base py-2 focus:outline-none"
            />
          </div>
        </div>

        {/* Row 2: Phone + Subject */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
              PHONE{' '}
              <span className="text-[#999999] lowercase">(optional)</span>
            </label>
            <input
              type="tel"
              placeholder="Your number phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-transparent text-white placeholder-[#666666] text-base py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
              SUBJECT <span className="text-[#FF4D4D]">*</span>
            </label>
            <select
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full bg-[#1F1F1F] text-white text-base py-2 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>
                Select a subject
              </option>
              <option value="Web Design">Website Design</option>
              <option value="Full-Stack Development">
                Web / App Development
              </option>
              <option value="SEO & Marketing">SEO / Marketing</option>
            </select>
          </div>
        </div>

        {/* Row 3: Budget */}
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
            YOUR BUDGET{' '}
            <span className="text-[#999999] lowercase">(optional)</span>
          </label>
          <input
            type="text"
            placeholder="A range budget for your project"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full bg-transparent text-white placeholder-[#666666] text-base py-2 focus:outline-none"
          />
        </div>

        {/* Row 4: Message with Bottom Divider */}
        <div className="border-b border-[#333333] pb-6">
          <label className="block text-[11px] uppercase tracking-wider text-white mb-2">
            MESSAGE
          </label>
          <textarea
            rows={3}
            placeholder="Wrire your message here ..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-transparent text-white placeholder-[#666666] text-base py-2 focus:outline-none resize-none"
          />
        </div>

        {/* Add An Attachment */}
        <div>
          <label className="inline-flex items-center gap-3 text-xs uppercase tracking-wider text-white hover:text-[#28E98C] cursor-pointer transition">
            <CloudUpload size={18} />
            <span>
              {form.fileName ? form.fileName : 'ADD AN ATTACHMENT'}
            </span>
            <input
              type="file"
              className="hidden"
              onChange={(e) =>
                setForm({
                  ...form,
                  fileName: e.target.files?.[0]?.name || '',
                })
              }
            />
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex items-center gap-5">
          <button
            type="submit"
            className="px-11 py-4 rounded-full bg-[#28E98C] hover:bg-transparent text-black hover:text-[#28E98C] border border-[#28E98C] font-medium text-sm uppercase tracking-wider transition cursor-pointer"
          >
            SEND MESSAGE
          </button>

          {submitted && (
            <span className="inline-flex items-center gap-2 text-sm text-[#28E98C]">
              <CheckCircle2 size={18} />
              Saved in LocalStorage &amp; Sent!
            </span>
          )}
        </div>
      </form>
    </section>
  );
};
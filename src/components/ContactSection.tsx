import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiCheck, FiCopy, FiGithub, FiInstagram, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { personalData } from '../data/data';

const socialIcons: Record<string, IconType> = {
  linkedin: FiLinkedin,
  github: FiGithub,
  instagram: FiInstagram,
};

const socialLabels: Record<string, string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
  instagram: 'Instagram',
};

type StatusType = 'idle' | 'submitting' | 'success' | 'error' | 'info';

interface FormStatus {
  type: StatusType;
  message: string;
}

interface FormFields {
  name: string;
  email: string;
  message: string;
}

const EMPTY_FORM: FormFields = { name: '', email: '', message: '' };

// Endpoint opsional (Formspree, Getform, dsb.). Jika tidak diisi, form memakai fallback mailto.
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim();

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

const inputClass =
  'w-full bg-transparent border border-gold/30 px-4 py-3 focus:outline-none focus:border-gold transition-colors disabled:opacity-60';

const ContactSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [form, setForm] = useState<FormFields>(EMPTY_FORM);
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const isSubmitting = status.type === 'submitting';
  const { contact } = personalData;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard tidak tersedia (mis. bukan HTTPS) — tautan mailto tetap bisa dipakai.
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const honeypot = formData.get('_gotcha');
    if (typeof honeypot === 'string' && honeypot.trim() !== '') {
      setStatus({ type: 'success', message: 'Pesan terkirim. Terima kasih sudah menghubungi!' });
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ type: 'error', message: 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.' });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`Pesan dari ${payload.name} — Portofolio Azcurt`);
      const body = encodeURIComponent(
        `Nama: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'info',
        message: `Aplikasi email kamu akan terbuka dengan draf pesan. Jika tidak terbuka, kirim langsung ke ${contact.email}.`,
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Mengirim pesan...' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _gotcha: '' }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setForm(EMPTY_FORM);
      setStatus({ type: 'success', message: 'Pesan terkirim. Terima kasih sudah menghubungi!' });
    } catch {
      setStatus({
        type: 'error',
        message: `Pesan gagal dikirim. Coba lagi nanti atau kirim langsung ke ${contact.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-4xl md:text-5xl mb-16"
        >
          Hubungi Saya
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-display text-2xl text-gold mb-6">Kirim Pesan</h3>
            <form className="space-y-6 relative" onSubmit={handleSubmit}>
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="company">Perusahaan (kosongkan)</label>
                <input id="company" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">
                  Nama
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  autoComplete="name"
                  placeholder="Nama kamu"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  autoComplete="email"
                  placeholder="nama@email.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  disabled={isSubmitting}
                  placeholder="Ceritakan kebutuhan atau ide proyekmu..."
                  className={inputClass}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-3 bg-gold text-charcoal font-medium uppercase tracking-wider hover:bg-gold/80 transition disabled:opacity-60 disabled:cursor-not-allowed ${focusRing}`}
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim'}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm leading-relaxed min-h-5 ${
                  status.type === 'error' ? 'text-red-600 dark:text-red-400' : 'text-gold'
                }`}
              >
                {status.message}
              </p>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-10"
          >
            <div>
              <h3 className="font-display text-2xl text-gold mb-5">Temukan Saya di</h3>
              <div className="flex gap-4">
                {Object.entries(personalData.social).map(([key, url]) => {
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[key] ?? key}
                      className={`p-3 rounded-full border border-gold/30 text-xl hover:bg-gold hover:text-charcoal transition ${focusRing}`}
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="font-display text-2xl text-gold">Informasi Kontak</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <FiMail className="text-gold mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider opacity-70">Email</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${contact.email}`}
                        className={`text-gold underline underline-offset-2 break-all rounded-sm ${focusRing}`}
                      >
                        {contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Salin alamat email"
                        className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-wider border border-gold/40 px-2.5 py-1 rounded hover:bg-gold hover:text-charcoal transition ${focusRing}`}
                      >
                        {copied ? (
                          <FiCheck aria-hidden="true" />
                        ) : (
                          <FiCopy aria-hidden="true" />
                        )}
                        {copied ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FaWhatsapp className="text-gold mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider opacity-70">WhatsApp</p>
                    <a
                      href={contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-gold underline underline-offset-2 rounded-sm ${focusRing}`}
                    >
                      {contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FiMapPin className="text-gold mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider opacity-70">Lokasi</p>
                    <p>{contact.location}</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

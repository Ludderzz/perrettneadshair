import React, { useState } from 'react';
import { MapPin, Mail, ArrowUpRight, MessageCircle, ExternalLink, Check, Phone } from 'lucide-react';

// Replace with the salon's Facebook Page username or numeric ID (e.g. 'perrettneadshairandbeauty')
const FACEBOOK_PAGE_ID = '61555605583551';
const FACEBOOK_PAGE_URL = `https://www.facebook.com/${FACEBOOK_PAGE_ID}`;
const SALON_EMAIL = 'perrettneadshair@outlook.com';
const BOOKING_URL = 'https://s-iq.co/BookingPortal/dist/?salonid=3ffc3edc-965a-4028-b9e9-78d0b9a7c07a&tab=book';
const PHONENUMBER = '01275 876600'

const ENQUIRY_TOPICS = [
  'General Enquiry',
  'Colour & Balayage Consultation',
  'Cut & Restyle Advice',
  'Beauty (Lashes, Brows & Nails)',
  'Facials & Massage',
  'Bridal / Occasion Hair',
];

type ContactMethod = 'email' | 'messenger';

export function ContactPage() {
  const [method, setMethod] = useState<ContactMethod>('email');
  const [formData, setFormData] = useState({
    name: '',
    topic: ENQUIRY_TOPICS[0],
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const buildFormattedMessage = () =>
    [
      `Hi Perrett Neads Hair & Beauty,`,
      ``,
      `Name: ${formData.name}`,
      `Enquiry: ${formData.topic}`,
      formData.message ? `Message: ${formData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const copyMessageToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      // Ignore clipboard errors if blocked by browser permissions
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = buildFormattedMessage();

    await copyMessageToClipboard(text);

    if (method === 'email') {
      const subject = encodeURIComponent(`${formData.topic} — ${formData.name}`);
      const body = encodeURIComponent(text);
      window.location.href = `mailto:${SALON_EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    const messengerUrl = `https://m.me/${FACEBOOK_PAGE_ID}?text=${encodeURIComponent(text)}`;
    window.open(messengerUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-16 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          Get In Touch
        </span>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tight">
          Contact &amp; Enquiries
        </h1>
        <p className="text-lg text-[#121212]/70 font-light leading-relaxed">
          Send an email or message our Clevedon salon on Facebook Messenger for consultations and enquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-7 bg-[#EAE6DF]/30 p-8 md:p-12 border border-[#121212]/10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase font-mono tracking-widest text-[#121212]/50 mb-8 pb-6 border-b border-[#121212]/10">
            <div className="inline-flex border border-[#121212]/15 bg-[#F7F4F0] p-1">
              <button
                type="button"
                onClick={() => setMethod('email')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[10px] font-mono uppercase tracking-widest transition-colors ${
                  method === 'email'
                    ? 'bg-[#121212] text-[#F7F4F0]'
                    : 'text-[#121212]/70 hover:text-[#121212]'
                }`}
              >
                <Mail size={13} className={method === 'email' ? 'text-[#C5A880]' : ''} />
                <span>Send Email</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('messenger')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[10px] font-mono uppercase tracking-widest transition-colors ${
                  method === 'messenger'
                    ? 'bg-[#121212] text-[#F7F4F0]'
                    : 'text-[#121212]/70 hover:text-[#121212]'
                }`}
              >
                <MessageCircle size={13} className={method === 'messenger' ? 'text-[#C5A880]' : ''} />
                <span>Messenger</span>
              </button>
            </div>

            {copied && (
              <span className="inline-flex items-center gap-1 text-[10px] text-[#C5A880]">
                <Check size={12} /> Copied to clipboard
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#121212]/70 block">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full bg-[#F7F4F0] border border-[#121212]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#C5A880] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#121212]/70 block">
                  Enquiry Type
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-[#F7F4F0] border border-[#121212]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#C5A880] transition-colors"
                >
                  {ENQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#121212]/70 block">
                Your Message *
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us what you're looking for, preferred days, or any hair & beauty notes..."
                className="w-full bg-[#F7F4F0] border border-[#121212]/15 p-4 text-sm focus:outline-none focus:border-[#C5A880] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#121212] text-[#F7F4F0] py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#C5A880] transition-colors flex items-center justify-center gap-2"
            >
              {method === 'email' ? (
                <>
                  <Mail size={15} />
                  <span>Send via Email</span>
                </>
              ) : (
                <>
                  <MessageCircle size={15} />
                  <span>Send via Facebook Messenger</span>
                </>
              )}
              <ArrowUpRight size={14} />
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#121212] text-[#F7F4F0] p-8 space-y-6">
            <h3 className="font-serif text-2xl">Salon Details</h3>
            <div className="space-y-4 text-sm font-light text-[#EAE6DF]/80 pt-2 border-t border-white/10">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-[#C5A880] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-white">Our Salon</p>
                  <p className="text-xs text-[#EAE6DF]/60 mt-0.5">
                    Unit 3, Neads Court, Knowles Rd, Clevedon BS21 7XS
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail size={18} className="text-[#C5A880] shrink-0" />
                <a
                  href={`mailto:${SALON_EMAIL}`}
                  className="text-xs font-mono hover:text-[#C5A880] transition-colors"
                >
                  {SALON_EMAIL}
                </a>
              </div>
                <div className="flex items-center gap-4">
                  <Phone size={18} className="text-[#C5A880] shrink-0" />
                  <a
                    href={`tel:${PHONENUMBER.replace(/\s+/g, '')}`}
                    className="text-xs font-mono hover:text-[#C5A880] transition-colors"
                  >
                    {PHONENUMBER}
                  </a>
                </div>

              <div className="flex items-center gap-4">
                <MessageCircle size={18} className="text-[#C5A880] shrink-0" />
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono hover:text-[#C5A880] transition-colors"
                >
                  Message us on Facebook
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#C5A880] text-[#C5A880] py-3.5 text-xs uppercase tracking-widest font-mono hover:bg-[#C5A880] hover:text-[#121212] transition-colors"
              >
                <span>Online Booking Portal</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
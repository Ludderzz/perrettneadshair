import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight, X, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import policyData from '../assets/policy.json';

interface PolicyItem {
  id: string;
  title: string;
  updated?: string;
  paragraphs: string[];
}

type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'paragraph'; text: string };

const POLICIES: PolicyItem[] = Array.isArray(policyData.policies) ? policyData.policies : [];

function parsePolicyBlocks(paragraphs: string[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];

  for (const raw of paragraphs) {
    const text = raw.trim();
    if (!text) continue;

    if (text.startsWith('•')) {
      const cleaned = text.replace(/^•\s*/, '');
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'list') {
        last.items.push(cleaned);
      } else {
        blocks.push({ type: 'list', items: [cleaned] });
      }
      continue;
    }

    const isHeading =
      text === text.toUpperCase() &&
      text.length <= 75 &&
      /[A-Z]/.test(text);

    if (isHeading) {
      blocks.push({ type: 'heading', text });
    } else {
      blocks.push({ type: 'paragraph', text });
    }
  }

  return blocks;
}

export function Footer() {
  const [activePolicyId, setActivePolicyId] = useState<string | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = POLICIES.findIndex((p) => p.id === activePolicyId);
  const activePolicy = activeIndex >= 0 ? POLICIES[activeIndex] : null;

  useEffect(() => {
    if (!activePolicy) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePolicyId(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePolicy]);

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activePolicyId]);

  const handleSelectPolicy = (id: string) => {
    setActivePolicyId(id);
  };

  const handlePrevPolicy = () => {
    if (POLICIES.length === 0) return;
    const prevIdx = (activeIndex - 1 + POLICIES.length) % POLICIES.length;
    setActivePolicyId(POLICIES[prevIdx].id);
  };

  const handleNextPolicy = () => {
    if (POLICIES.length === 0) return;
    const nextIdx = (activeIndex + 1) % POLICIES.length;
    setActivePolicyId(POLICIES[nextIdx].id);
  };

  const contentBlocks = activePolicy ? parsePolicyBlocks(activePolicy.paragraphs) : [];

  return (
    <>
      <footer className="bg-[#121212] text-[#F7F4F0] pt-24 pb-12 px-6 border-t border-[#121212]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 pb-16 border-b border-[#F7F4F0]/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-serif text-3xl tracking-tight">Perrett Neads</span>
            <p className="text-sm text-[#EAE6DF]/70 font-light max-w-sm leading-relaxed">
              Bespoke studio located in Clevedon. Dedicated to precision craft, healthy care, and an intimate salon experience.
            </p>
            <div className="pt-2">
              <a
                href="mailto:perrettneadshair@outlook.com"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C5A880] border-b border-[#C5A880]/40 pb-1 hover:border-[#C5A880] transition-colors"
              >
                <span>perrettneadshair@outlook.com</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Studio Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880]">Studio Hours</h4>
            <div className="space-y-2.5 text-sm text-[#EAE6DF]/80 font-light">
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span>Tuesday</span>
                <span className="font-mono text-xs">10:00am – 8:00pm</span>
              </p>
                <p className="flex justify-between border-b border-white/5 pb-2">
                <span>Wednesday</span>
                <span className="font-mono text-xs">10:00am – 6:00pm</span>
              </p>
                <p className="flex justify-between border-b border-white/5 pb-2">
                <span>Thursday</span>
                <span className="font-mono text-xs">11:00am – 8:00pm</span>
              </p>
                <p className="flex justify-between border-b border-white/5 pb-2">
                <span>Friday</span>
                <span className="font-mono text-xs">10:00am – 6:00pm</span>
              </p>
            
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span>Saturday</span>
                <span className="font-mono text-xs">10:00am – 4:00pm</span>
              </p>
              <p className="flex justify-between pb-2 text-[#C5A880]">
                <span>Sun &amp; Mon</span>
                <span className="font-mono text-xs">Closed</span>
              </p>
            </div>
          </div>

          {/* Location & Quick Links */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880]">Location &amp; Nav</h4>
            <div className="space-y-3 text-sm text-[#EAE6DF]/80 font-light">
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-[#C5A880] shrink-0" />
                Unit 3, Neads Court, Knowles Rd, Clevedon BS21 7XS
              </p>
            </div>
            <div className="flex items-center gap-6 pt-2 text-xs uppercase tracking-widest text-[#EAE6DF]/60 font-mono">
              <Link to="/services" className="hover:text-[#C5A880] transition-colors">Services</Link>
              <Link to="/philosophy" className="hover:text-[#C5A880] transition-colors">Philosophy</Link>
              <Link to="/contact" className="hover:text-[#C5A880] transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        {/* Policies Bar */}
        <div className="max-w-7xl mx-auto py-8 border-b border-[#F7F4F0]/10">
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880] block mb-4">
            Studio Policies &amp; Terms
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-mono text-[#EAE6DF]/70">
            {POLICIES.map((policy) => (
              <button
                key={policy.id}
                type="button"
                onClick={() => handleSelectPolicy(policy.id)}
                className="text-left hover:text-[#C5A880] underline decoration-[#F7F4F0]/20 underline-offset-4 hover:decoration-[#C5A880] transition-colors cursor-pointer"
              >
                {policy.title}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EAE6DF]/40 font-mono">
          <p>© {new Date().getFullYear()} Perrett Neads. All rights reserved.</p>
        </div>
      </footer>

      {/* Pop-Out Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setActivePolicyId(null)}
          className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] max-h-[780px] bg-[#F7F4F0] text-[#121212] border border-[#121212]/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Top Bar */}
            <div className="px-6 sm:px-8 py-5 bg-[#121212] text-[#F7F4F0] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 bg-[#C5A880]/15 border border-[#C5A880]/40 text-[#C5A880] flex items-center justify-center shrink-0">
                  <FileText size={15} />
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880] block">
                    {activePolicy.updated || 'Perrett Neads'} · {String(activeIndex + 1).padStart(2, '0')} of {String(POLICIES.length).padStart(2, '0')}
                  </span>
                  <h2
                    id="policy-modal-title"
                    className="font-serif text-xl sm:text-2xl tracking-tight text-[#F7F4F0] truncate"
                  >
                    {activePolicy.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActivePolicyId(null)}
                aria-label="Close policy window"
                className="p-2 text-[#EAE6DF]/70 hover:text-[#F7F4F0] hover:bg-white/10 transition-colors shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Policy Selector */}
            <div className="md:hidden px-4 py-3 border-b border-[#121212]/10 bg-[#EAE6DF]/60 flex items-center gap-1.5 overflow-x-auto shrink-0">
              {POLICIES.map((tab) => {
                const isSelected = tab.id === activePolicy.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectPolicy(tab.id)}
                    className={`px-3 py-1.5 text-[11px] font-mono whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#121212] text-[#F7F4F0]'
                        : 'bg-[#F7F4F0] text-[#121212]/70 border border-[#121212]/10'
                    }`}
                  >
                    {tab.title}
                  </button>
                );
              })}
            </div>

            {/* Main Split Body */}
            <div className="flex-1 flex min-h-0 overflow-hidden">
              {/* Desktop Sidebar Navigation */}
              <aside className="hidden md:flex w-72 shrink-0 bg-[#EAE6DF]/55 border-r border-[#121212]/10 flex-col justify-between overflow-y-auto p-4">
                <div className="space-y-1">
                  <span className="px-3 pt-1 pb-2 text-[10px] uppercase tracking-[0.25em] font-mono text-[#121212]/45 block">
                    All Studio Policies
                  </span>
                  {POLICIES.map((item, idx) => {
                    const isSelected = item.id === activePolicy.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectPolicy(item.id)}
                        className={`w-full text-left px-3.5 py-3 text-xs transition-all flex items-start gap-2.5 border-l-2 ${
                          isSelected
                            ? 'bg-[#F7F4F0] text-[#121212] font-medium border-[#C5A880] shadow-xs'
                            : 'text-[#121212]/65 hover:text-[#121212] hover:bg-[#F7F4F0]/60 border-transparent'
                        }`}
                      >
                        <span className="font-mono text-[10px] text-[#C5A880] mt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-snug">{item.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 p-3.5 bg-[#F7F4F0]/80 border border-[#121212]/10 text-[11px] text-[#121212]/60 font-light leading-relaxed">
                  Questions about a booking or patch test? Email{' '}
                  <a
                    href="mailto:hello@perrettneads.co.uk"
                    className="text-[#121212] underline decoration-[#C5A880] underline-offset-2 font-normal"
                  >
                    perrettneadshair@outlook.com
                  </a>
                </div>
              </aside>

              {/* Scrollable Reading Pane */}
              <div
                ref={bodyScrollRef}
                className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 sm:py-10"
              >
                <div className="max-w-2xl space-y-5">
                  <div className="pb-5 border-b border-[#121212]/10">
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#121212] tracking-tight">
                      {activePolicy.title}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#121212]/45 mt-2">
                      Perrett Neads · Clevedon Studio Guidelines
                    </p>
                  </div>

                  <div className="space-y-4 text-[15px] sm:text-base text-[#121212]/80 font-light leading-[1.8]">
                    {contentBlocks.map((block, index) => {
                      if (block.type === 'heading') {
                        return (
                          <h4
                            key={index}
                            className="text-xs font-mono uppercase tracking-[0.2em] text-[#121212] font-semibold pt-5 first:pt-1 pb-2 border-b border-[#121212]/10"
                          >
                            {block.text}
                          </h4>
                        );
                      }

                      if (block.type === 'list') {
                        return (
                          <ul
                            key={index}
                            className="space-y-3 bg-[#EAE6DF]/40 border border-[#121212]/10 p-5 sm:p-6"
                          >
                            {block.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] mt-2.5 shrink-0" />
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }

                      return (
                        <p key={index} className="leading-[1.8]">
                          {block.text}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="px-6 sm:px-8 py-4 bg-[#EAE6DF]/70 border-t border-[#121212]/10 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevPolicy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F4F0] border border-[#121212]/15 text-xs font-mono text-[#121212] hover:border-[#121212] transition-colors"
                >
                  <ChevronLeft size={14} />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextPolicy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F4F0] border border-[#121212]/15 text-xs font-mono text-[#121212] hover:border-[#121212] transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActivePolicyId(null)}
                className="bg-[#121212] text-[#F7F4F0] px-6 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] hover:text-[#121212] transition-colors"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
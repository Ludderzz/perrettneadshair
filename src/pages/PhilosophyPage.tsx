import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, ArrowUpRight, Scissors } from 'lucide-react';

export function PhilosophyPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="max-w-3xl mb-20 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          Our Ethos
        </span>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05]">
          A sanctuary for hair health & modern craft.
        </h1>
        <p className="text-lg text-[#121212]/70 font-light leading-relaxed pt-2">
          Perrett Neads was founded on a simple premise: great hair requires time, technical precision, and absolute respect for structural integrity.
        </p>
      </div>

      {/* Core Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 01</span>
          <h3 className="font-serif text-2xl">Unhurried Attention</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            We operate on a strict one-on-one booking model. No overlapping clients or rushed timelines—just dedicated focus entirely on your hair during your appointment.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 02</span>
          <h3 className="font-serif text-2xl">Integrity-Led Colour</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            Using low-toxin formulations and advanced bond-rebuilding treatments, we achieve striking dimensional tones without compromising hair health or scalp balance.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 03</span>
          <h3 className="font-serif text-2xl">Tailored Precision</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            Every cut is engineered around your growth patterns, face shape, and daily styling routine to ensure effortless manageability long after you leave the studio.
          </p>
        </div>
      </div>

      {/* Split Editorial Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-28">
        <div className="lg:col-span-6 bg-[#121212] text-[#F7F4F0] p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
            <Scissors size={260} className="stroke-[0.5]" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block mb-4">Clevedon Local</span>
          <h3 className="font-serif text-3xl mb-6">Rooted in North Somerset</h3>
          <p className="text-sm text-[#EAE6DF]/80 font-light leading-relaxed mb-6">
            Situated right here in Clevedon, our studio provides a calm retreat away from the noise of high-street salons. We wanted to build a space where clients can genuinely decompress.
          </p>
          <div className="space-y-3 text-xs uppercase tracking-widest text-[#C5A880] font-mono">
            <p>✓ Bespoke Interior Design</p>
            <p>✓ Private, Relaxed Atmosphere</p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono">Our Promise</span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight">
            Education meets home maintenance.
          </h2>
          <p className="text-[#121212]/80 font-light leading-relaxed">
            A great salon finish shouldn't vanish after your first home wash. We take the time during every session to walk you through correct product application, styling techniques, and protective routines.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] transition-colors"
            >
              <span>Book Your Consultation</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
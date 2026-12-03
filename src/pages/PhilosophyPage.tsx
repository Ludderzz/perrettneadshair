import { Link } from 'react-router-dom';
import { ArrowUpRight, Scissors } from 'lucide-react';
import coverImg from '../assets/perrettscover.jpeg';

export function PhilosophyPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header with Studio Cover Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
            Our Ethos
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05]">
            A sanctuary for care &amp; modern craft.
          </h1>
          <p className="text-lg text-[#121212]/70 font-light leading-relaxed pt-2 max-w-2xl">
            Perrett Neads was founded on a simple premise: lasting results require time, technical precision, and absolute respect for structural integrity and comfort.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#EAE6DF]/65 border border-[#121212]/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xs">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880] mb-4">
              Studio Identity
            </span>
            <div className="w-full max-w-[260px] aspect-[4/3] overflow-hidden flex items-center justify-center">
              <img
                src={coverImg}
                alt="Perrett Neads Hair and Beauty Family Salon emblem"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="mt-5 pt-4 border-t border-[#121212]/10 w-full">
              <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-[#121212]/55 block">
                Clevedon · North Somerset
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 01</span>
          <h3 className="font-serif text-2xl">Unhurried Attention</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            We operate on a calm, unhurried booking approach with no rushed timelines—just dedicated focus on your appointment and comfort.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 02</span>
          <h3 className="font-serif text-2xl">Integrity-Led Craft</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            From colour and bond care to lashes, brows, nails, and massage, every service prioritises long-term health and careful preparation.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 03</span>
          <h3 className="font-serif text-2xl">Tailored Precision</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            Every treatment and finish is adapted to your features, texture, and everyday routine so results feel effortless long after you leave.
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
            Situated right here in Clevedon, our family salon provides a calm retreat away from the noise of high-street rush. We wanted to build a space where clients can genuinely decompress.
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
            Great studio results shouldn't fade prematurely. We take the time during every session to walk you through practical aftercare, product choices, and simple maintenance habits.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] transition-colors"
            >
              <span>Get In Touch</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
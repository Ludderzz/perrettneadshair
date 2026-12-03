import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight, Scissors } from 'lucide-react';

export function Home() {
  return (
    <div>
      {/* Hero Section with Editorial Imagery */}
      <section className="relative pt-12 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Editorial Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold border border-[#C5A880]/30 px-3.5 py-1.5 font-mono">
              <Sparkles size={12} /> Independent Hair Studio in Clevedon
            </div>
            
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.98]">
              Modern craft, <br />
              <span className="italic font-light text-[#C5A880]">quietly elevated.</span>
            </h1>
            
            <p className="text-lg text-[#121212]/70 max-w-xl font-light leading-relaxed pt-2">
              Perrett Neads delivers precision cutting, dimensional custom colour, and transformative treatments tailored entirely to your personal narrative.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] transition-colors"
              >
                <span>Explore Services</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="border border-[#121212]/20 text-[#121212] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-[#121212] transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          {/* Visual Image Grid / Hero Imagery */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE6DF] relative border border-[#121212]/10 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
                  alt="Salon Styling Work"
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 bg-[#121212] text-[#F7F4F0]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] block font-mono">Clevedon</span>
                <span className="font-serif text-lg">Bespoke Studio</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-[#EAE6DF]/60 border border-[#121212]/10">
                <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">Focus</span>
                <span className="font-serif text-base block mt-1">Hair Integrity</span>
              </div>
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE6DF] relative border border-[#121212]/10 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800" 
                  alt="Hair Color and Tone"
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Process Strip */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-[#121212]/10 border border-[#121212]/10">
          <div className="bg-[#F7F4F0] p-6 space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">01 / Consult</span>
            <span className="font-serif text-lg">In-Depth Analysis</span>
          </div>
          <div className="bg-[#F7F4F0] p-6 space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">02 / Colour</span>
            <span className="font-serif text-lg">Custom Formulas</span>
          </div>
          <div className="bg-[#F7F4F0] p-6 space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">03 / Cut</span>
            <span className="font-serif text-lg">Precision Execution</span>
          </div>
          <div className="bg-[#F7F4F0] p-6 space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">04 / Care</span>
            <span className="font-serif text-lg">Integrity First</span>
          </div>
        </div>
      </section>

      {/* Featured Services Preview Section */}
      <section className="py-28 bg-[#EAE6DF]/50 border-y border-[#121212]/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block mb-3 font-mono">Expertise</span>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Signature Offerings</h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] hover:text-[#C5A880] transition-colors"
            >
              <span>View Full Menu</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F7F4F0] p-8 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl">Cut & Finish</h3>
                  <span className="font-serif text-lg text-[#C5A880]">From £65</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light">Precision cuts designed for effortless maintenance and striking silhouette definition.</p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/5">Includes consultation & wash</div>
            </div>

            <div className="bg-[#F7F4F0] p-8 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl">Colour & Balayage</h3>
                  <span className="font-serif text-lg text-[#C5A880]">From £120</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light">Custom dimensional lightening techniques paired with glossing toners for mirror shine.</p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/5">Requires 48h skin test</div>
            </div>

            <div className="bg-[#F7F4F0] p-8 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl">Treatments</h3>
                  <span className="font-serif text-lg text-[#C5A880]">From £40</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light">Molecular bond repair and scalp rebalancing rituals to restore structural hair health.</p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/5">Standalone or add-on</div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Teaser */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono">Our Approach</span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight">
              Hair design rooted in integrity and environment.
            </h2>
            <p className="text-[#121212]/80 font-light leading-relaxed">
              We believe a hair salon should feel like a sanctuary rather than a factory floor. Based right here in Clevedon, Perrett Neads offers an unhurried, meticulous space where your hair's health is paramount.
            </p>
            <div className="pt-2">
              <Link
                to="/philosophy"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] border-b border-[#121212]/30 pb-1 hover:border-[#121212] transition-colors"
              >
                <span>Read Our Full Philosophy</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-6 bg-[#121212] text-[#F7F4F0] p-10 md:p-14 relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
              <Scissors size={240} className="stroke-[0.5]" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block mb-4">Client Note</span>
            <blockquote className="font-serif text-2xl md:text-3xl italic leading-snug mb-8 text-[#EAE6DF]">
              "The most relaxed I've ever felt in a salon. The attention to detail with my colour and cut is unmatched."
            </blockquote>
            <div className="text-xs uppercase tracking-widest text-[#C5A880] font-mono">— Verified Client Review</div>
          </div>
        </div>
      </section>
    </div>
  );
}
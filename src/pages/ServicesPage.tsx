import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export function ServicesPage() {
  const [activeTab, setActiveTab] = useState<'cut' | 'colour' | 'treatments'>('cut');

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="max-w-3xl mb-16 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          The Menu
        </span>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight">
          Services & Pricing
        </h1>
        <p className="text-lg text-[#121212]/70 font-light leading-relaxed">
          Every appointment begins with a thorough consultation to align with your personal style, hair texture, and long-term maintenance goals.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex items-center gap-2 bg-[#EAE6DF]/60 p-1.5 border border-[#121212]/10 w-fit mb-12 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('cut')}
          className={`px-6 py-3 text-xs uppercase tracking-widest font-medium transition-all whitespace-nowrap ${activeTab === 'cut' ? 'bg-[#121212] text-[#F7F4F0]' : 'text-[#121212]/70 hover:text-[#121212]'}`}
        >
          Cut & Styling
        </button>
        <button 
          onClick={() => setActiveTab('colour')}
          className={`px-6 py-3 text-xs uppercase tracking-widest font-medium transition-all whitespace-nowrap ${activeTab === 'colour' ? 'bg-[#121212] text-[#F7F4F0]' : 'text-[#121212]/70 hover:text-[#121212]'}`}
        >
          Colour & Tone
        </button>
        <button 
          onClick={() => setActiveTab('treatments')}
          className={`px-6 py-3 text-xs uppercase tracking-widest font-medium transition-all whitespace-nowrap ${activeTab === 'treatments' ? 'bg-[#121212] text-[#F7F4F0]' : 'text-[#121212]/70 hover:text-[#121212]'}`}
        >
          Treatments & Care
        </button>
      </div>

      {/* Tab Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {activeTab === 'cut' && (
          <>
            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Signature Cut & Blow Dry</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£65</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Includes in-depth consultation, prescriptive wash, precision cut tailored to your face shape, and professional blow dry finish.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Duration: 60 mins</span>
                <span>Essential Maintenance</span>
              </div>
            </div>

            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Restyle & Transformation</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£85</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Extended appointment designed for major length reductions, structural reshaping, or complete aesthetic transitions.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Duration: 75 mins</span>
                <span>Major Change</span>
              </div>
            </div>

            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Blow Dry & Styling</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£42</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Luxurious cleansing ritual followed by a smooth, voluminous, or textured blow dry finish tailored to your event.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Duration: 45 mins</span>
                <span>Styling</span>
              </div>
            </div>
          </>
        )}

        {activeTab === 'colour' && (
          <>
            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Full Head Balayage / Highlights</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">From £120</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Dimensional lightening technique creating soft graduation and sun-kissed depth. Includes custom glossing toner and finish.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Requires skin test 48h prior</span>
                <span>Custom Lightening</span>
              </div>
            </div>

            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Root Tint & Refresh</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£75</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Seamless regrowth application for grey coverage or base maintenance, paired with a mid-length gloss refresher.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Duration: 90 mins</span>
                <span>Colour Maintenance</span>
              </div>
            </div>

            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Glossing & Toner Treatment</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£50</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Revive vibrancy, neutralize unwanted warmth, and seal the hair cuticle for mirror-like reflection and softness.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Duration: 45 mins</span>
                <span>Tone Correction</span>
              </div>
            </div>
          </>
        )}

        {activeTab === 'treatments' && (
          <>
            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Bespoke Bond Repair Ritual</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£50</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Intensive molecular restructuring treatment designed to repair broken disulfide bonds caused by heat and chemical processing.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Standalone or add-on</span>
                <span>Hair Health</span>
              </div>
            </div>

            <div className="bg-[#EAE6DF]/30 p-8 md:p-10 border border-[#121212]/10 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl">Scalp Detox & Rebalance</h3>
                  <span className="font-serif text-2xl text-[#C5A880]">£40</span>
                </div>
                <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                  Deep cleansing exfoliation ritual to clear product buildup, stimulate micro-circulation, and promote optimal follicle health.
                </p>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/10 flex justify-between">
                <span>Includes head massage</span>
                <span>Scalp Care</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Booking CTA Banner */}
      <div className="bg-[#121212] text-[#F7F4F0] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block">Ready for a change?</span>
          <h3 className="font-serif text-3xl md:text-4xl">Book your consultation today</h3>
          <p className="text-sm text-[#EAE6DF]/70 font-light">
            Unsure which service matches your hair history? Reach out to our Clevedon studio for personalized guidance.
          </p>
        </div>
        <Link
          to="/contact"
          className="bg-[#C5A880] text-[#121212] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F4F0] transition-colors shrink-0 flex items-center gap-2"
        >
          <span>Enquire Now</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
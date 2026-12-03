import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin,  ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#121212] text-[#F7F4F0] pt-24 pb-12 px-6 border-t border-[#121212]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-[#F7F4F0]/10">
        
        {/* Brand & Mission */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-serif text-3xl tracking-tight">Perrett Neads</span>
          <p className="text-sm text-[#EAE6DF]/70 font-light max-w-sm leading-relaxed">
            Bespoke hair design studio located in Clevedon. Dedicated to precision craft, healthy hair, and an intimate salon experience.
          </p>
          <div className="pt-2">
            <a 
              href="mailto:hello@perrettneads.co.uk"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C5A880] border-b border-[#C5A880]/40 pb-1 hover:border-[#C5A880] transition-colors"
            >
              <span>hello@perrettneads.co.uk</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        {/* Studio Hours */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880]">Studio Hours</h4>
          <div className="space-y-2.5 text-sm text-[#EAE6DF]/80 font-light">
            <p className="flex justify-between border-b border-white/5 pb-2">
              <span>Tuesday – Friday</span>
              <span className="font-mono text-xs">9:00am – 6:00pm</span>
            </p>
            <p className="flex justify-between border-b border-white/5 pb-2">
              <span>Saturday</span>
              <span className="font-mono text-xs">9:00am – 4:00pm</span>
            </p>
            <p className="flex justify-between pb-2 text-[#C5A880]">
              <span>Sun & Mon</span>
              <span className="font-mono text-xs">Closed</span>
            </p>
          </div>
        </div>

        {/* Location & Quick Links */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880]">Location & Nav</h4>
          <div className="space-y-3 text-sm text-[#EAE6DF]/80 font-light">
            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-[#C5A880] shrink-0" />
              Clevedon, North Somerset, UK
            </p>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs uppercase tracking-widest text-[#EAE6DF]/60 font-mono">
            <Link to="/services" className="hover:text-[#C5A880] transition-colors">Services</Link>
            <Link to="/philosophy" className="hover:text-[#C5A880] transition-colors">Philosophy</Link>
            <Link to="/contact" className="hover:text-[#C5A880] transition-colors">Contact</Link>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EAE6DF]/40 font-mono">
        <p>© {new Date().getFullYear()} Perrett Neads. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-4 sm:mt-0">
          <a href="#" className="hover:text-[#C5A880] transition-colors flex items-center gap-1.5">
          </a>
        </div>
      </div>
    </footer>
  );
}
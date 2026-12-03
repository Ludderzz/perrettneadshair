import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/perrettslogo.jpeg';

const BOOKING_URL =
  'https://s-iq.co/BookingPortal/dist/?salonid=3ffc3edc-965a-4028-b9e9-78d0b9a7c07a&tab=book';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F7F4F0]/85 backdrop-blur-xl border-b border-[#121212]/5">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3.5 group">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src={logoImg}
              alt="Perrett Neads Hair and Beauty Family Salon logo"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-serif text-2xl md:text-3xl tracking-tight font-normal text-[#121212]">
              Perrett Neads
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold -mt-1 font-mono">
              Clevedon Studio
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-xs font-medium uppercase tracking-[0.2em] text-[#121212]/70">
          <Link to="/" className="hover:text-[#121212] transition-colors">Home</Link>
          <Link to="/services" className="hover:text-[#121212] transition-colors">Services</Link>
          <Link to="/philosophy" className="hover:text-[#121212] transition-colors">Philosophy</Link>
          <Link to="/contact" className="hover:text-[#121212] transition-colors">Contact</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <span
            title="Flexible payments available via Klarna"
            className="inline-flex items-center gap-2 bg-[#EAE6DF]/80 border border-[#121212]/10 px-3 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#121212]/75"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFB3C7] border border-[#121212]/15 shrink-0" />
            <span>Pay with</span>
            <span className="font-semibold tracking-wider text-[#121212] bg-[#FFB3C7]/70 px-1.5 py-0.5 rounded-xs">
              Klarna
            </span>
          </span>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-6 py-3.5 text-xs uppercase tracking-widest font-medium overflow-hidden transition-all hover:bg-[#C5A880]"
          >
            <span>Enquire &amp; Book</span>
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#121212]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-24 left-0 w-full bg-[#F7F4F0] border-b border-[#121212]/10 px-6 py-10 flex flex-col gap-6 shadow-2xl">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Home</Link>
          <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Services</Link>
          <Link to="/philosophy" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Philosophy</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif">Contact</Link>

          <div className="flex items-center justify-between bg-[#EAE6DF]/70 border border-[#121212]/10 px-4 py-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#121212]/75">
            <span>Flexible payments available</span>
            <span className="font-semibold tracking-wider text-[#121212] bg-[#FFB3C7]/75 px-2 py-0.5 rounded-xs">
              Pay with Klarna
            </span>
          </div>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#121212] text-[#F7F4F0] py-4 text-center text-xs uppercase tracking-widest font-medium"
          >
            Enquire &amp; Book
          </a>
        </div>
      )}
    </header>
  );
}
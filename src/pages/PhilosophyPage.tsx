import { Link } from 'react-router-dom';
import { ArrowUpRight, Scissors } from 'lucide-react';
import coverImg from '../assets/perrettscover.jpeg';
import meetTheTeamImg from '../assets/meettheteam.jpg';

  const BOOKAPPOINT = 
  'https://s-iq.co/BookingPortal/dist/?salonid=3ffc3edc-965a-4028-b9e9-78d0b9a7c07a&tab=book'


export function PhilosophyPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header with Salon Cover Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
            Our Salon Ethos
          </span>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.05]">
            Hair &amp; beauty crafted with unhurried care.
          </h1>
          <p className="text-lg text-[#121212]/70 font-light leading-relaxed pt-2 max-w-2xl">
            Perrett Neads Hair &amp; Beauty brings together precision cutting, bespoke colour, and Beauty treatments under one roof—built on thoughtful consultations, healthy condition, and lasting comfort.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#EAE6DF]/65 border border-[#121212]/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xs">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880] mb-4">
              Perrett Neads · Clevedon
            </span>
            <div className="w-full max-w-[260px] aspect-[4/3] overflow-hidden flex items-center justify-center">
              <img
                src={coverImg}
                alt="Perrett Neads Hair and Beauty Clevedon"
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

      {/* Core Hair & Beauty Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 01</span>
          <h3 className="font-serif text-2xl">Tailored Consultations</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            Every hair or beauty visit starts with listening. We take time to understand your hair texture, skin needs, and routine so every appointment feels personal and unhurried.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 02</span>
          <h3 className="font-serif text-2xl">Condition-First Hair</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            From precision cuts and restyles to balayage, foils, and root colour, we pair 48-hour skin testing with careful formulation to protect shine, strength, and hair health.
          </p>
        </div>

        <div className="bg-[#EAE6DF]/40 p-8 border border-[#121212]/10 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block">Pillar 03</span>
          <h3 className="font-serif text-2xl">Detail-Led Beauty</h3>
          <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
            Through Beauty, we offer classic and Russian lashes, brow lamination, BIAB nails, spa pedicures, facials, and massage—carried out with calm, meticulous care.
          </p>
        </div>
      </div>

      {/* Meet the Team */}
      <section className="mb-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#121212]/15">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block mb-2">
              The Salon Team
            </span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Meet the Team</h2>
          </div>
          <p className="text-sm text-[#121212]/65 font-light max-w-md">
            Stylists, colourists, and beauty specialists dedicated to hair and beauty care at our Clevedon salon.
          </p>
        </div>

        {/* Full Team Graphic */}
        <figure className="max-w-3xl mx-auto bg-[#EAE6DF]/45 border border-[#121212]/10 p-4 sm:p-6 mb-10">
          <img
            src={meetTheTeamImg}
            alt="Meet our team at Perrett Neads Hair and Beauty in Clevedon: Emma, Kelly, Olivia, Libby, Caitlin and Eve"
            className="w-full h-auto object-contain block"
          />
          <figcaption className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#121212]/55">
            <span>Emma · Kelly · Olivia · Libby · Caitlin · Eve</span>
            <span>Perrett Neads · Clevedon</span>
          </figcaption>
        </figure>
        </section>

      {/* Split Editorial Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-6 bg-[#121212] text-[#F7F4F0] p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
            <Scissors size={260} className="stroke-[0.5]" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block mb-4">Clevedon Local</span>
          <h3 className="font-serif text-3xl mb-6">Rooted in North Somerset</h3>
          <p className="text-sm text-[#EAE6DF]/80 font-light leading-relaxed mb-6">
            Situated right here in Clevedon, our hair and beauty salon offers a calm retreat away from rushed high-street appointments—a welcoming space where you can genuinely unwind.
          </p>
          <div className="space-y-3 text-xs uppercase tracking-widest text-[#C5A880] font-mono">
            <p>✓ Hair &amp; Beauty Under One Roof</p>
            <p>✓ Relaxed Salon Atmosphere</p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono">Our Promise</span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight">
            Results designed to last beyond the salon.
          </h2>
          <p className="text-[#121212]/80 font-light leading-relaxed">
            Whether you visit for a cut and colour or lashes, nails, and skin care, we take the time to share practical home-care advice, maintenance timelines, and product guidance tailored to you.
          </p>
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] transition-colors"
            >
              <span>View Price List</span>
              <ArrowUpRight size={14} />
            </Link>
             <a
                href={BOOKAPPOINT}
                target='_blank'
                rel="noopener noreferrer"
                className="border border-[#121212]/20 text-[#121212] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-[#121212] transition-colors"
              >
                Book Appointment
              </a>
          </div>
        </div>
      </div>
    </div>
  );
}
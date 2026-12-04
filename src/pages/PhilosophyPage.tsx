import { Link } from 'react-router-dom';
import { ArrowUpRight, Scissors, User } from 'lucide-react';
import coverImg from '../assets/perrettscover.jpeg';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Team Member Name',
    role: 'Salon Manager · Senior Stylist',
    specialty: 'Cutting & Dimensional Colour',
    bio: 'Add a short bio covering hair specialties, experience, and favourite techniques.',
  },
  {
    id: 'member-2',
    name: 'Team Member Name',
    role: 'Senior Stylist',
    specialty: 'Balayage & Foil Work',
    bio: 'Add a short bio covering hair specialties, experience, and favourite techniques.',
  },
  {
    id: 'member-3',
    name: 'Team Member Name',
    role: 'Senior Stylist',
    specialty: 'Precision Cuts & Styling',
    bio: 'Add a short bio covering hair specialties, experience, and favourite techniques.',
  },
  {
    id: 'member-4',
    name: 'Team Member Name',
    role: 'Stylist',
    specialty: 'Colour, Toning & Blow Drys',
    bio: 'Add a short bio covering hair specialties, experience, and favourite techniques.',
  },
  {
    id: 'member-5',
    name: 'Team Member Name',
    role: 'Stylist',
    specialty: 'Restyles & Occasion Hair Up',
    bio: 'Add a short bio covering hair specialties, experience, and favourite techniques.',
  },
  {
    id: 'member-6',
    name: 'Eve',
    role: 'Beauty Specialist · Beauty by Eve',
    specialty: 'Lashes, Brows, Nails & Massage',
    bio: 'Add a short bio covering lash artistry, brow lamination, BIAB nails, facials, and massage.',
  },
];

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
            Perrett Neads Hair &amp; Beauty brings together precision cutting, bespoke colour, and Beauty by Eve treatments under one roof—built on thoughtful consultations, healthy condition, and lasting comfort.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#EAE6DF]/65 border border-[#121212]/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xs">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A880] mb-4">
              Hair &amp; Beauty Family Salon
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
            Through Beauty by Eve, we offer classic and Russian lashes, brow lamination, BIAB nails, spa pedicures, facials, and massage—carried out with calm, meticulous care.
          </p>
        </div>
      </div>

      {/* Meet the Team (6 Placeholders) */}
      <section className="mb-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-12 border-b border-[#121212]/15">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.id}
              className="bg-[#EAE6DF]/35 border border-[#121212]/10 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Portrait Placeholder */}
                <div className="aspect-[4/5] bg-[#EAE6DF] border-b border-[#121212]/10 relative flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-full border border-[#121212]/15 bg-[#F7F4F0] flex items-center justify-center text-[#121212]/35 mb-3">
                        <User size={24} strokeWidth={1.25} />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#121212]/45">
                        Photo Coming Soon
                      </span>
                      <span className="text-[10px] font-mono text-[#C5A880] mt-1">
                        0{index + 1} / 06
                      </span>
                    </>
                  )}
                </div>

                {/* Details */}
                <div className="p-7 space-y-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A880] block">
                      {member.role}
                    </span>
                    <h3 className="font-serif text-2xl text-[#121212] mt-1">{member.name}</h3>
                  </div>

                  <p className="text-sm text-[#121212]/70 font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-7 py-4 border-t border-[#121212]/10 bg-[#F7F4F0]/60 text-[10px] font-mono uppercase tracking-widest text-[#121212]/50">
                Focus · {member.specialty}
              </div>
            </div>
          ))}
        </div>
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
            Situated right here in Clevedon, our family hair and beauty salon offers a calm retreat away from rushed high-street appointments—a welcoming space where you can genuinely unwind.
          </p>
          <div className="space-y-3 text-xs uppercase tracking-widest text-[#C5A880] font-mono">
            <p>✓ Hair &amp; Beauty Under One Roof</p>
            <p>✓ Relaxed Family Salon Atmosphere</p>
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
            <Link
              to="/contact"
              className="border border-[#121212]/20 text-[#121212] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-[#121212] transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
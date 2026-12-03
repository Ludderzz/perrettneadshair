import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type CategoryKey = 'all' | 'facials-massage' | 'brows-lashes' | 'extensions' | 'nails-pedicures' | 'waxing';

interface ServiceItem {
  name: string;
  price: string;
  meta: string;
  category: Exclude<CategoryKey, 'all'>;
}

const SERVICES: ServiceItem[] = [
  // Facials and Massage
  { name: 'Facial 60 mins', price: '£35', meta: '60 mins · Facials & Massage', category: 'facials-massage' },
  { name: 'Back, Neck and Shoulder Massage', price: '£40', meta: 'Targeted Relief · Facials & Massage', category: 'facials-massage' },
  { name: 'Hot Stone Massage', price: '£49', meta: 'Warm Stone Therapy · Facials & Massage', category: 'facials-massage' },
  { name: 'Full Body Massage', price: '£55', meta: 'Full Body · Facials & Massage', category: 'facials-massage' },

  // Brows & Lash Lift Packages
  { name: 'Lash Lift & Tint', price: '£30', meta: 'Natural Lift · Brows & Packages', category: 'brows-lashes' },
  { name: 'Brow Tint and Wax', price: '£14', meta: 'Shape & Tint · Brows & Packages', category: 'brows-lashes' },
  { name: 'Brow Lamination & Tint', price: '£32', meta: 'Laminated Finish · Brows & Packages', category: 'brows-lashes' },
  { name: 'HD Brows', price: '£35', meta: 'Bespoke Brow Design · Brows & Packages', category: 'brows-lashes' },

  // Eyelash Extensions
  { name: 'Individual Classic', price: '£50', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Hybrid Full Set', price: '£65', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'American Volume Set', price: '£70', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Russian Set', price: '£75', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Lash Extension Removal', price: '£18', meta: 'Safe Removal · Eyelash Extensions', category: 'extensions' },
  { name: 'Individual Classic Infill', price: '£25', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'Hybrid Infill', price: '£35', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'American Volume Infill', price: '£35', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'Russian Volume Infill', price: '£40', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },

  // Nails & Pedicures
  { name: 'BIAB Manicure', price: '£40', meta: 'Builder Gel · Nails', category: 'nails-pedicures' },
  { name: 'Gel Removal', price: '£15', meta: 'Gentle Removal · Nails', category: 'nails-pedicures' },
  { name: 'Spa Pedi & Gel', price: '£29', meta: 'Foot Care & Gel · Pedicures', category: 'nails-pedicures' },
  { name: 'Gel Toes', price: '£18', meta: 'Gel Finish · Pedicures', category: 'nails-pedicures' },

  // Waxing
  { name: 'Full Leg', price: '£29', meta: 'Waxing', category: 'waxing' },
  { name: 'Half Leg', price: '£19', meta: 'Waxing', category: 'waxing' },
  { name: 'Underarm', price: '£13', meta: 'Waxing', category: 'waxing' },
  { name: 'Bikini', price: '£15', meta: 'Waxing', category: 'waxing' },
  { name: 'Lip/Chin', price: '£12', meta: 'Waxing', category: 'waxing' },
  { name: 'Eyebrow', price: '£8', meta: 'Waxing', category: 'waxing' },
];

const TABS: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All Services' },
  { key: 'facials-massage', label: 'Facials & Massage' },
  { key: 'extensions', label: 'Lash Extensions' },
  { key: 'brows-lashes', label: 'Brows & Lift' },
  { key: 'nails-pedicures', label: 'Nails & Pedicures' },
  { key: 'waxing', label: 'Waxing' },
];

const GROUP_SECTIONS: { category: Exclude<CategoryKey, 'all'>; title: string; subtitle: string }[] = [
  {
    category: 'facials-massage',
    title: 'Facials & Massage',
    subtitle: 'Restorative skin and tension-relieving body treatments.',
  },
  {
    category: 'brows-lashes',
    title: 'Brows & Lash Lift',
    subtitle: 'Defined brows, tinting, lamination, and natural lash lifts.',
  },
  {
    category: 'extensions',
    title: 'Eyelash Extensions',
    subtitle: 'Full sets, infills, and safe removal across classic, hybrid, and volume styles.',
  },
  {
    category: 'nails-pedicures',
    title: 'Nails & Pedicures',
    subtitle: 'BIAB manicures, gel finishes, removals, and spa pedicures.',
  },
  {
    category: 'waxing',
    title: 'Waxing',
    subtitle: 'Smooth, precise waxing treatments from head to toe.',
  },
];

export function ServicesPage() {
  const [activeTab, setActiveTab] = useState<CategoryKey>('all');

  const filteredServices =
    activeTab === 'all' ? SERVICES : SERVICES.filter((item) => item.category === activeTab);

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="max-w-3xl mb-14 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          Beauty by Eve · Clevedon Studio
        </span>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight">
          Beauty Price List
        </h1>
        <p className="text-lg text-[#121212]/70 font-light leading-relaxed">
          Bespoke beauty, lash, brow, nail, and massage treatments at Perrett Neads. Filter by treatment category below or view the full menu at a glance.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex items-center gap-1.5 bg-[#EAE6DF]/70 p-1.5 border border-[#121212]/10 w-fit max-w-full mb-14 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-3 text-xs uppercase tracking-widest font-medium transition-all whitespace-nowrap ${
              activeTab === tab.key
                ? 'bg-[#121212] text-[#F7F4F0]'
                : 'text-[#121212]/70 hover:text-[#121212]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grouped View for All Services, or Focused Grid for a Single Category */}
      {activeTab === 'all' ? (
        <div className="space-y-16 mb-20">
          {GROUP_SECTIONS.map((section) => {
            const items = SERVICES.filter((s) => s.category === section.category);
            return (
              <section key={section.category} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#121212]/15">
                  <div>
                    <h2 className="font-serif text-3xl md:text-4xl text-[#121212]">{section.title}</h2>
                    <p className="text-sm text-[#121212]/65 font-light mt-1">{section.subtitle}</p>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A880]">
                    {items.length} {items.length === 1 ? 'Treatment' : 'Treatments'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-[#EAE6DF]/35 hover:bg-[#EAE6DF]/60 p-6 border border-[#121212]/10 hover:border-[#C5A880] transition-all flex flex-col justify-between gap-5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-xl text-[#121212] leading-snug">{item.name}</h3>
                        <span className="font-serif text-2xl text-[#C5A880] shrink-0">{item.price}</span>
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/45 pt-3 border-t border-[#121212]/10">
                        {item.meta}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {filteredServices.map((item) => (
            <div
              key={item.name}
              className="bg-[#EAE6DF]/35 p-8 border border-[#121212]/10 flex flex-col justify-between space-y-6"
            >
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-serif text-2xl text-[#121212]">{item.name}</h3>
                <span className="font-serif text-2xl text-[#C5A880] shrink-0">{item.price}</span>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/45 pt-4 border-t border-[#121212]/10">
                {item.meta}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking CTA Banner */}
      <div className="bg-[#121212] text-[#F7F4F0] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block">
            Beauty by Eve
          </span>
          <h3 className="font-serif text-3xl md:text-4xl">Ready to book your treatment?</h3>
          <p className="text-sm text-[#EAE6DF]/70 font-light">
            Get in touch with our Clevedon studio for availability, patch test guidance, or custom appointment requests.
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
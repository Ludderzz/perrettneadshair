import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';

type MainGroup = 'all' | 'hair' | 'beauty';

type SubCategory =
  | 'all'
  | 'hair-cutting'
  | 'child-cuts'
  | 'hair-styling'
  | 'hair-colouring'
  | 'hair-extensions'
  | 'facials-massage'
  | 'brows-lashes'
  | 'extensions'
  | 'nails-pedicures'
  | 'waxing';

interface TierPrices {
  stylist?: number | null;
  seniorStylist?: number | null;
  salonManager?: number | null;
  priceLabel?: string;
}

interface ServiceItem {
  name: string;
  price?: string;
  tiers?: TierPrices;
  note?: string;
  group: Exclude<MainGroup, 'all'>;
  category: Exclude<SubCategory, 'all'>;
}

function formatPrice(value?: number | null, fallbackLabel?: string): string {
  if (typeof value === 'number' && !Number.isNaN(value)) {
    return `£${value}`;
  }
  return fallbackLabel ?? 'Quote';
}

const SERVICES: ServiceItem[] = [
  // Hair — Cutting
  { name: 'Short Cut & Blow Dry', tiers: { stylist: 51, seniorStylist: 56, salonManager: 59 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Long Cut & Blow Dry', tiers: { stylist: 54, seniorStylist: 59, salonManager: 62 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Re-style', tiers: { stylist: 58, seniorStylist: 63, salonManager: 66 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Short Wash & Cut', tiers: { stylist: 49, seniorStylist: 50, salonManager: 54 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Long Wash & Cut', tiers: { stylist: 51, seniorStylist: 53, salonManager: 56 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Dry Cut', tiers: { stylist: 40, seniorStylist: 43, salonManager: 49 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Cut, Shampoo & Set', tiers: { stylist: 50, seniorStylist: 53, salonManager: 56 }, group: 'hair', category: 'hair-cutting' },
  { name: 'Fringe Trim', tiers: { stylist: 6, seniorStylist: 6, salonManager: 6 }, group: 'hair', category: 'hair-cutting' },

  // Hair — Child Cuts
  { name: 'Dry Cut (0–4 Years)', tiers: { stylist: 20, seniorStylist: 20, salonManager: 20 }, group: 'hair', category: 'child-cuts' },
  { name: 'Dry Cut (5–12 Years)', tiers: { stylist: 25, seniorStylist: 25, salonManager: 25 }, group: 'hair', category: 'child-cuts' },
  {
    name: 'Wash, Blowdry, Plaits, Curling & Straightening',
    tiers: { stylist: null, seniorStylist: null, salonManager: null, priceLabel: 'Extra £15' },
    note: 'Add-on',
    group: 'hair',
    category: 'child-cuts',
  },
  { name: 'Hair Tinsel (6 Strands)', tiers: { stylist: 15, seniorStylist: 15, salonManager: 15 }, group: 'hair', category: 'child-cuts' },

  // Hair — Styling
  { name: 'Blow Dry (Short)', tiers: { stylist: 43, seniorStylist: 46, salonManager: 49 }, group: 'hair', category: 'hair-styling' },
  { name: 'Blow Dry (Long)', tiers: { stylist: 47, seniorStylist: 50, salonManager: 53 }, group: 'hair', category: 'hair-styling' },
  { name: 'Shampoo & Set', tiers: { stylist: 47, seniorStylist: 50, salonManager: 53 }, group: 'hair', category: 'hair-styling' },
  { name: 'Hair Up', tiers: { stylist: 55, seniorStylist: 58, salonManager: 61 }, group: 'hair', category: 'hair-styling' },

  // Hair — Colouring
  { name: 'Full Head Colour', tiers: { stylist: 71, seniorStylist: 75, salonManager: 75 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Retouch Colour', tiers: { stylist: 65, seniorStylist: 71, salonManager: 71 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Mini Root Retouch', tiers: { stylist: 43, seniorStylist: 44, salonManager: 44 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Balayage & Toning', tiers: { stylist: 139, seniorStylist: 140, salonManager: 140 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Full Head Foils (Long)', tiers: { stylist: 94, seniorStylist: 99, salonManager: 99 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Full Head Foils (Short)', tiers: { stylist: 90, seniorStylist: 95, salonManager: 95 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: '¾ Head of Foils', tiers: { stylist: 85, seniorStylist: 89, salonManager: 89 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Half Head Foils', tiers: { stylist: 79, seniorStylist: 84, salonManager: 84 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'T-Section of Foils', tiers: { stylist: 69, seniorStylist: 73, salonManager: 73 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Parting of Foils', tiers: { stylist: 57, seniorStylist: 61, salonManager: 61 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Cap Highlights', tiers: { stylist: 57, seniorStylist: 61, salonManager: 61 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Full Head Foils, In-Between Colour & Toner (Long)', tiers: { stylist: 177, seniorStylist: 187, salonManager: 187 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Full Head Foils, In-Between Colour & Toner (Short)', tiers: { stylist: 174, seniorStylist: 185, salonManager: 185 }, note: '48h skin test', group: 'hair', category: 'hair-colouring' },
  { name: 'Colour Toner', tiers: { stylist: 40, seniorStylist: 40, salonManager: 40 }, group: 'hair', category: 'hair-colouring' },
  { name: 'Extra Chemical Product & Foils', tiers: { stylist: 40, seniorStylist: 40, salonManager: 40 }, note: 'Add-on', group: 'hair', category: 'hair-colouring' },
  { name: 'Colour Correction', tiers: { stylist: null, seniorStylist: null, salonManager: null }, note: 'By consultation', group: 'hair', category: 'hair-colouring' },

  // Hair — Extensions
  { name: 'Beauty Works Tape, Stick Tips & Nanobonds', tiers: { stylist: null, seniorStylist: null, salonManager: null }, note: 'By consultation', group: 'hair', category: 'hair-extensions' },

  // Beauty by Eve — Facials & Massage
  { name: 'Facial (60 mins)', price: '£35', group: 'beauty', category: 'facials-massage' },
  { name: 'Back, Neck & Shoulder Massage', price: '£40', group: 'beauty', category: 'facials-massage' },
  { name: 'Hot Stone Massage', price: '£49', group: 'beauty', category: 'facials-massage' },
  { name: 'Full Body Massage', price: '£55', group: 'beauty', category: 'facials-massage' },

  // Beauty by Eve — Brows & Lash Lift
  { name: 'Brow Tint & Wax', price: '£14', group: 'beauty', category: 'brows-lashes' },
  { name: 'Lash Lift & Tint', price: '£30', group: 'beauty', category: 'brows-lashes' },
  { name: 'Brow Lamination & Tint', price: '£32', group: 'beauty', category: 'brows-lashes' },
  { name: 'HD Brows', price: '£35', group: 'beauty', category: 'brows-lashes' },

  // Beauty by Eve — Eyelash Extensions
  { name: 'Individual Classic — Full Set', price: '£50', group: 'beauty', category: 'extensions' },
  { name: 'Hybrid — Full Set', price: '£65', group: 'beauty', category: 'extensions' },
  { name: 'American Volume — Full Set', price: '£70', group: 'beauty', category: 'extensions' },
  { name: 'Russian Volume — Full Set', price: '£75', group: 'beauty', category: 'extensions' },
  { name: 'Individual Classic — Infill', price: '£25', group: 'beauty', category: 'extensions' },
  { name: 'Hybrid — Infill', price: '£35', group: 'beauty', category: 'extensions' },
  { name: 'American Volume — Infill', price: '£35', group: 'beauty', category: 'extensions' },
  { name: 'Russian Volume — Infill', price: '£40', group: 'beauty', category: 'extensions' },
  { name: 'Lash Extension Removal', price: '£18', group: 'beauty', category: 'extensions' },

  // Beauty by Eve — Nails & Pedicures
  { name: 'BIAB Manicure', price: '£40', group: 'beauty', category: 'nails-pedicures' },
  { name: 'Gel Removal', price: '£15', group: 'beauty', category: 'nails-pedicures' },
  { name: 'Spa Pedi & Gel', price: '£29', group: 'beauty', category: 'nails-pedicures' },
  { name: 'Gel Toes', price: '£18', group: 'beauty', category: 'nails-pedicures' },

  // Beauty by Eve — Waxing
  { name: 'Eyebrow', price: '£8', group: 'beauty', category: 'waxing' },
  { name: 'Lip / Chin', price: '£12', group: 'beauty', category: 'waxing' },
  { name: 'Underarm', price: '£13', group: 'beauty', category: 'waxing' },
  { name: 'Bikini', price: '£15', group: 'beauty', category: 'waxing' },
  { name: 'Half Leg', price: '£19', group: 'beauty', category: 'waxing' },
  { name: 'Full Leg', price: '£29', group: 'beauty', category: 'waxing' },
];

const SUB_CATEGORIES: {
  key: Exclude<SubCategory, 'all'>;
  group: Exclude<MainGroup, 'all'>;
  label: string;
  title: string;
}[] = [
  { key: 'hair-cutting', group: 'hair', label: 'Cut & Finish', title: 'Cut & Finish' },
  { key: 'child-cuts', group: 'hair', label: 'Child Cuts', title: 'Child Cuts' },
  { key: 'hair-styling', group: 'hair', label: 'Styling', title: 'Styling' },
  { key: 'hair-colouring', group: 'hair', label: 'Colouring', title: 'Colouring' },
  { key: 'hair-extensions', group: 'hair', label: 'Extensions', title: 'Hair Extensions' },
  { key: 'facials-massage', group: 'beauty', label: 'Facials & Massage', title: 'Facials & Massage' },
  { key: 'brows-lashes', group: 'beauty', label: 'Brows & Lift', title: 'Brows & Lash Lift' },
  { key: 'extensions', group: 'beauty', label: 'Lash Extensions', title: 'Eyelash Extensions' },
  { key: 'nails-pedicures', group: 'beauty', label: 'Nails & Pedicures', title: 'Nails & Pedicures' },
  { key: 'waxing', group: 'beauty', label: 'Waxing', title: 'Waxing' },
];

function ServiceSection({
  title,
  badge,
  items,
}: {
  title: string;
  badge?: string;
  items: ServiceItem[];
}) {
  if (items.length === 0) return null;
  const hasTiers = items.some((i) => Boolean(i.tiers));

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#121212]/15">
        <div className="flex items-baseline gap-3">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#121212]">{title}</h2>
          {badge && (
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A880]">
              {badge}
            </span>
          )}
        </div>

        {hasTiers ? (
          <div className="hidden sm:grid grid-cols-3 gap-6 text-right text-[10px] font-mono uppercase tracking-widest text-[#121212]/45 w-64 shrink-0">
            <span>Stylist</span>
            <span>Senior</span>
            <span className="text-[#C5A880]">Manager</span>
          </div>
        ) : (
          <span className="hidden sm:block text-[10px] font-mono uppercase tracking-widest text-[#121212]/45">
            Price
          </span>
        )}
      </div>

      <div className="divide-y divide-[#121212]/8">
        {items.map((item) => (
          <div
            key={item.name}
            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 hover:bg-[#EAE6DF]/35 px-2 -mx-2 transition-colors"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-serif text-lg text-[#121212]">{item.name}</span>
              {item.note && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#121212]/45">
                  · {item.note}
                </span>
              )}
            </div>

            {item.tiers ? (
              <div className="grid grid-cols-3 gap-4 sm:gap-6 sm:w-64 shrink-0 text-left sm:text-right pt-1 sm:pt-0">
                <div>
                  <span className="sm:hidden text-[9px] font-mono uppercase tracking-wider text-[#121212]/45 block">
                    Stylist
                  </span>
                  <span className="font-serif text-base text-[#121212]/85">
                    {formatPrice(item.tiers.stylist, item.tiers.priceLabel)}
                  </span>
                </div>
                <div>
                  <span className="sm:hidden text-[9px] font-mono uppercase tracking-wider text-[#121212]/45 block">
                    Senior
                  </span>
                  <span className="font-serif text-base text-[#121212]/85">
                    {formatPrice(item.tiers.seniorStylist, item.tiers.priceLabel)}
                  </span>
                </div>
                <div>
                  <span className="sm:hidden text-[9px] font-mono uppercase tracking-wider text-[#C5A880] block">
                    Manager
                  </span>
                  <span className="font-serif text-base text-[#C5A880] font-medium">
                    {formatPrice(item.tiers.salonManager, item.tiers.priceLabel)}
                  </span>
                </div>
              </div>
            ) : (
              <span className="font-serif text-lg text-[#C5A880] shrink-0">{item.price}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesPage() {
  const [mainGroup, setMainGroup] = useState<MainGroup>('all');
  const [subCategory, setSubCategory] = useState<SubCategory>('all');
  const [query, setQuery] = useState('');

  const handleGroupChange = (group: MainGroup) => {
    setMainGroup(group);
    setSubCategory('all');
  };

  const availableSubCategories = useMemo(() => {
    if (mainGroup === 'all') return SUB_CATEGORIES;
    return SUB_CATEGORIES.filter((s) => s.group === mainGroup);
  }, [mainGroup]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      if (mainGroup !== 'all' && item.group !== mainGroup) return false;
      if (subCategory !== 'all' && item.category !== subCategory) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.note?.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [mainGroup, subCategory, query]);

  const visibleSections = useMemo(() => {
    return availableSubCategories.filter((sec) =>
      filteredServices.some((item) => item.category === sec.key)
    );
  }, [availableSubCategories, filteredServices]);

  return (
    <div className="py-16 sm:py-20 px-6 max-w-5xl mx-auto">
      {/* Minimal Header */}
      <div className="max-w-2xl mb-12 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          Clevedon Salon · Menu
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl tracking-tight text-[#121212]">
          Services &amp; Pricing
        </h1>
        <p className="text-base text-[#121212]/65 font-light leading-relaxed">
          Hair prices are guide starting prices across Stylist, Senior Stylist, and Salon Manager tiers, alongside Beauty by Eve treatments.
        </p>
      </div>

      {/* Primary Filter Bar + Search */}
      <div className="space-y-4 mb-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Primary Segmented Control */}
          <div className="inline-flex bg-[#EAE6DF]/75 p-1 border border-[#121212]/10 w-fit">
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'hair', label: 'Hair' },
                { key: 'beauty', label: 'Beauty by Eve' },
              ] as { key: MainGroup; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleGroupChange(tab.key)}
                className={`px-5 py-2.5 text-xs uppercase tracking-widest font-medium transition-colors ${
                  mainGroup === tab.key
                    ? 'bg-[#121212] text-[#F7F4F0]'
                    : 'text-[#121212]/65 hover:text-[#121212]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#121212]/40 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatments..."
              aria-label="Search treatments"
              className="w-full bg-[#F7F4F0] border border-[#121212]/15 pl-9 pr-8 py-2.5 text-xs text-[#121212] placeholder:text-[#121212]/40 focus:outline-none focus:border-[#121212] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#121212]/45 hover:text-[#121212]"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Sub-Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setSubCategory('all')}
            className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
              subCategory === 'all'
                ? 'border-[#121212] bg-[#121212] text-[#F7F4F0]'
                : 'border-[#121212]/12 text-[#121212]/60 hover:border-[#121212]/40 hover:text-[#121212]'
            }`}
          >
            All {mainGroup === 'hair' ? 'Hair' : mainGroup === 'beauty' ? 'Beauty' : ''}
          </button>

          {availableSubCategories.map((sub) => (
            <button
              key={sub.key}
              type="button"
              onClick={() => setSubCategory(sub.key)}
              className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                subCategory === sub.key
                  ? 'border-[#121212] bg-[#121212] text-[#F7F4F0]'
                  : 'border-[#121212]/12 text-[#121212]/60 hover:border-[#121212]/40 hover:text-[#121212]'
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      {visibleSections.length > 0 ? (
        <div className="space-y-14 mb-20">
          {visibleSections.map((section) => (
            <ServiceSection
              key={section.key}
              title={section.title}
              badge={mainGroup === 'all' && section.group === 'beauty' ? 'Beauty by Eve' : undefined}
              items={filteredServices.filter((s) => s.category === section.key)}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center border border-[#121212]/10 bg-[#EAE6DF]/30 mb-20 space-y-3">
          <p className="font-serif text-2xl text-[#121212]">No treatments match "{query}"</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setMainGroup('all');
              setSubCategory('all');
            }}
            className="text-xs font-mono uppercase tracking-widest text-[#C5A880] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Subtle Booking Footer */}
      <div className="border-t border-[#121212]/15 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-serif text-2xl text-[#121212]">Ready to book or need a quote?</p>
          <p className="text-xs text-[#121212]/60 font-light">
            Colour services require a 48-hour skin test. Extensions &amp; colour corrections are quoted on consultation.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 bg-[#121212] text-[#F7F4F0] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A880] hover:text-[#121212] transition-colors shrink-0"
        >
          <span>Book Appointment</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
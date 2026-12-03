import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type CategoryKey =
  | 'all'
  | 'hair-cutting'
  | 'hair-styling'
  | 'hair-extensions'
  | 'hair-colouring'
  | 'facials-massage'
  | 'brows-lashes'
  | 'extensions'
  | 'nails-pedicures'
  | 'waxing';

interface TierPrices {
  stylist?: number | null;
  seniorStylist?: number | null;
  salonManager?: number | null;
}

interface ServiceItem {
  name: string;
  price?: string;
  tiers?: TierPrices;
  meta: string;
  category: Exclude<CategoryKey, 'all'>;
}

const ENQUIRE_LABEL = 'Enquire for pricing';

function formatTierPrice(value?: number | null): string {
  if (typeof value === 'number' && !Number.isNaN(value)) {
    return `From £${value}`;
  }
  return ENQUIRE_LABEL;
}

const SERVICES: ServiceItem[] = [
  // Hair Cutting (from Perrett Neads Clevedon price list — Apprentice column redacted in source)
  {
    name: 'Short Cut and Blow Dry',
    tiers: { stylist: 51, seniorStylist: 56, salonManager: 59 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Long Cut and Blow Dry',
    tiers: { stylist: 54, seniorStylist: 59, salonManager: 62 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Re-style',
    tiers: { stylist: 58, seniorStylist: 63, salonManager: 66 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Short Wash and Cut',
    tiers: { stylist: 49, seniorStylist: 50, salonManager: 54 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Long Wash and Cut',
    tiers: { stylist: 51, seniorStylist: 53, salonManager: 56 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Dry Cut',
    tiers: { stylist: 40, seniorStylist: 43, salonManager: 49 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Cut, Shampoo and Set',
    tiers: { stylist: 50, seniorStylist: 53, salonManager: 56 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },
  {
    name: 'Fringe Trim',
    tiers: { stylist: 6, seniorStylist: 6, salonManager: 6 },
    meta: 'Prices From · Hair Cutting',
    category: 'hair-cutting',
  },

  // Hair Styling
  {
    name: 'Blow Dry Short',
    tiers: { stylist: 43, seniorStylist: 46, salonManager: 49 },
    meta: 'Prices From · Styling',
    category: 'hair-styling',
  },
  {
    name: 'Blow Dry Long',
    tiers: { stylist: 47, seniorStylist: 50, salonManager: 53 },
    meta: 'Prices From · Styling',
    category: 'hair-styling',
  },
  {
    name: 'Shampoo and Set',
    tiers: { stylist: 47, seniorStylist: 50, salonManager: 53 },
    meta: 'Prices From · Styling',
    category: 'hair-styling',
  },
  {
    name: 'Hair Up',
    tiers: { stylist: 55, seniorStylist: 58, salonManager: 61 },
    meta: 'Prices From · Styling',
    category: 'hair-styling',
  },

  // Hair Extensions
  {
    name: 'Beauty Works Tape, Stick Tips and Nanobonds',
    tiers: { stylist: null, seniorStylist: null, salonManager: null },
    meta: 'By Appointment Quotation Only · Hair Extensions',
    category: 'hair-extensions',
  },

  // Hair Colouring
  {
    name: 'Full Head Colour',
    tiers: { stylist: 71, seniorStylist: 75, salonManager: 75 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Retouch Colour',
    tiers: { stylist: 65, seniorStylist: 71, salonManager: 71 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Balayage and Toning',
    tiers: { stylist: 139, seniorStylist: 140, salonManager: 140 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Full Head Foils (Long)',
    tiers: { stylist: 94, seniorStylist: 99, salonManager: 99 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Full Head Foils (Short)',
    tiers: { stylist: 90, seniorStylist: 95, salonManager: 95 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Half Head Foils',
    tiers: { stylist: 79, seniorStylist: 84, salonManager: 84 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: '¾ Head of Foils',
    tiers: { stylist: 85, seniorStylist: 89, salonManager: 89 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Mini Root Retouch',
    tiers: { stylist: 43, seniorStylist: 44, salonManager: 44 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'T-Section of Foils',
    tiers: { stylist: 69, seniorStylist: 73, salonManager: 73 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Parting of Foils',
    tiers: { stylist: 57, seniorStylist: 61, salonManager: 61 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Cap Highlights',
    tiers: { stylist: 57, seniorStylist: 61, salonManager: 61 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Full Head Foils, In Between Colour and Toner — Long',
    tiers: { stylist: 177, seniorStylist: 187, salonManager: 187 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Full Head Foils, In Between Colour and Toner — Short',
    tiers: { stylist: 174, seniorStylist: 185, salonManager: 185 },
    meta: 'Prices From · 48h Skin Test Required',
    category: 'hair-colouring',
  },
  {
    name: 'Colour Correction',
    tiers: { stylist: null, seniorStylist: null, salonManager: null },
    meta: 'By Quotation · Consultation Required',
    category: 'hair-colouring',
  },
  {
    name: 'Colour Toner',
    tiers: { stylist: 40, seniorStylist: 40, salonManager: 40 },
    meta: 'Prices From · Colour & Tone',
    category: 'hair-colouring',
  },
  {
    name: 'Extra Chemical Product and Foils',
    tiers: { stylist: 40, seniorStylist: 40, salonManager: 40 },
    meta: 'Prices From · Add-On',
    category: 'hair-colouring',
  },

  // Beauty by Eve — Facials and Massage
  { name: 'Facial 60 mins', price: '£35', meta: '60 mins · Facials & Massage', category: 'facials-massage' },
  { name: 'Back, Neck and Shoulder Massage', price: '£40', meta: 'Targeted Relief · Facials & Massage', category: 'facials-massage' },
  { name: 'Hot Stone Massage', price: '£49', meta: 'Warm Stone Therapy · Facials & Massage', category: 'facials-massage' },
  { name: 'Full Body Massage', price: '£55', meta: 'Full Body · Facials & Massage', category: 'facials-massage' },

  // Beauty by Eve — Brows & Lash Lift Packages
  { name: 'Lash Lift & Tint', price: '£30', meta: 'Natural Lift · Brows & Packages', category: 'brows-lashes' },
  { name: 'Brow Tint and Wax', price: '£14', meta: 'Shape & Tint · Brows & Packages', category: 'brows-lashes' },
  { name: 'Brow Lamination & Tint', price: '£32', meta: 'Laminated Finish · Brows & Packages', category: 'brows-lashes' },
  { name: 'HD Brows', price: '£35', meta: 'Bespoke Brow Design · Brows & Packages', category: 'brows-lashes' },

  // Beauty by Eve — Eyelash Extensions
  { name: 'Individual Classic', price: '£50', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Hybrid Full Set', price: '£65', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'American Volume Set', price: '£70', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Russian Set', price: '£75', meta: 'Full Set · Eyelash Extensions', category: 'extensions' },
  { name: 'Lash Extension Removal', price: '£18', meta: 'Safe Removal · Eyelash Extensions', category: 'extensions' },
  { name: 'Individual Classic Infill', price: '£25', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'Hybrid Infill', price: '£35', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'American Volume Infill', price: '£35', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },
  { name: 'Russian Volume Infill', price: '£40', meta: 'Maintenance · Eyelash Extensions', category: 'extensions' },

  // Beauty by Eve — Nails & Pedicures
  { name: 'BIAB Manicure', price: '£40', meta: 'Builder Gel · Nails', category: 'nails-pedicures' },
  { name: 'Gel Removal', price: '£15', meta: 'Gentle Removal · Nails', category: 'nails-pedicures' },
  { name: 'Spa Pedi & Gel', price: '£29', meta: 'Foot Care & Gel · Pedicures', category: 'nails-pedicures' },
  { name: 'Gel Toes', price: '£18', meta: 'Gel Finish · Pedicures', category: 'nails-pedicures' },

  // Beauty by Eve — Waxing
  { name: 'Full Leg', price: '£29', meta: 'Waxing', category: 'waxing' },
  { name: 'Half Leg', price: '£19', meta: 'Waxing', category: 'waxing' },
  { name: 'Underarm', price: '£13', meta: 'Waxing', category: 'waxing' },
  { name: 'Bikini', price: '£15', meta: 'Waxing', category: 'waxing' },
  { name: 'Lip/Chin', price: '£12', meta: 'Waxing', category: 'waxing' },
  { name: 'Eyebrow', price: '£8', meta: 'Waxing', category: 'waxing' },
];

const TABS: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All Services' },
  { key: 'hair-cutting', label: 'Cut & Finish' },
  { key: 'hair-styling', label: 'Styling' },
  { key: 'hair-colouring', label: 'Colouring' },
  { key: 'hair-extensions', label: 'Hair Extensions' },
  { key: 'facials-massage', label: 'Facials & Massage' },
  { key: 'extensions', label: 'Lash Extensions' },
  { key: 'brows-lashes', label: 'Brows & Lift' },
  { key: 'nails-pedicures', label: 'Nails & Pedicures' },
  { key: 'waxing', label: 'Waxing' },
];

const GROUP_SECTIONS: { category: Exclude<CategoryKey, 'all'>; title: string; subtitle: string }[] = [
  {
    category: 'hair-cutting',
    title: 'Hair Cutting (Prices From)',
    subtitle: 'Tailored cuts and finishes priced by Stylist, Senior Stylist, and Salon Manager.',
  },
  {
    category: 'hair-styling',
    title: 'Styling (Prices From)',
    subtitle: 'Blow drys, sets, and occasion hair up priced across studio tiers.',
  },
  {
    category: 'hair-extensions',
    title: 'Hair Extensions',
    subtitle: 'Beauty Works tape, stick tips, and nanobonds tailored by appointment.',
  },
  {
    category: 'hair-colouring',
    title: 'Colouring (Prices From)',
    subtitle: 'Full colour, foils, balayage, toners, and colour corrections across studio tiers.',
  },
  {
    category: 'facials-massage',
    title: 'Facials & Massage · Beauty by Eve',
    subtitle: 'Restorative skin and tension-relieving body treatments.',
  },
  {
    category: 'brows-lashes',
    title: 'Brows & Lash Lift · Beauty by Eve',
    subtitle: 'Defined brows, tinting, lamination, and natural lash lifts.',
  },
  {
    category: 'extensions',
    title: 'Eyelash Extensions · Beauty by Eve',
    subtitle: 'Full sets, infills, and safe removal across classic, hybrid, and volume styles.',
  },
  {
    category: 'nails-pedicures',
    title: 'Nails & Pedicures · Beauty by Eve',
    subtitle: 'BIAB manicures, gel finishes, removals, and spa pedicures.',
  },
  {
    category: 'waxing',
    title: 'Waxing · Beauty by Eve',
    subtitle: 'Smooth, precise waxing treatments from head to toe.',
  },
];

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <div className="bg-[#EAE6DF]/35 hover:bg-[#EAE6DF]/60 p-6 border border-[#121212]/10 hover:border-[#C5A880] transition-all flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl text-[#121212] leading-snug">{item.name}</h3>
          {item.price && (
            <span className="font-serif text-2xl text-[#C5A880] shrink-0">{item.price}</span>
          )}
        </div>

        {item.tiers && (
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#121212]/10 text-left">
            <div className="bg-[#F7F4F0]/80 p-2.5 border border-[#121212]/10">
              <span className="text-[9px] font-mono uppercase tracking-wider text-[#121212]/50 block">
                Stylist
              </span>
              <span className="font-serif text-sm sm:text-base text-[#121212] mt-0.5 block">
                {formatTierPrice(item.tiers.stylist)}
              </span>
            </div>

            <div className="bg-[#F7F4F0]/80 p-2.5 border border-[#121212]/10">
              <span className="text-[9px] font-mono uppercase tracking-wider text-[#121212]/50 block">
                Senior Stylist
              </span>
              <span className="font-serif text-sm sm:text-base text-[#121212] mt-0.5 block">
                {formatTierPrice(item.tiers.seniorStylist)}
              </span>
            </div>

            <div className="bg-[#F7F4F0]/80 p-2.5 border border-[#121212]/10">
              <span className="text-[9px] font-mono uppercase tracking-wider text-[#C5A880] font-semibold block">
                Salon Manager
              </span>
              <span className="font-serif text-sm sm:text-base text-[#C5A880] mt-0.5 block">
                {formatTierPrice(item.tiers.salonManager)}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/45 pt-3 border-t border-[#121212]/10">
        {item.meta}
      </div>
    </div>
  );
}

export function ServicesPage() {
  const [activeTab, setActiveTab] = useState<CategoryKey>('all');

  const filteredServices =
    activeTab === 'all' ? SERVICES : SERVICES.filter((item) => item.category === activeTab);

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="max-w-3xl mb-14 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
          Perrett Neads &amp; Beauty by Eve · Clevedon Studio
        </span>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight">
          Services &amp; Pricing
        </h1>
        <p className="text-lg text-[#121212]/70 font-light leading-relaxed">
          All hair prices are from the Clevedon price list across Stylist, Senior Stylist, and Salon Manager tiers, paired with Beauty by Eve treatments.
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
                    <ServiceCard key={item.name} item={item} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredServices.map((item) => (
            <ServiceCard key={item.name} item={item} />
          ))}
        </div>
      )}

      {/* Booking CTA Banner */}
      <div className="bg-[#121212] text-[#F7F4F0] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block">
            Perrett Neads · Clevedon
          </span>
          <h3 className="font-serif text-3xl md:text-4xl">Ready to book your appointment?</h3>
          <p className="text-sm text-[#EAE6DF]/70 font-light">
            Get in touch with our Clevedon studio for availability, extensions or colour correction quotations, or patch test guidance.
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
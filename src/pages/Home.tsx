import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Scissors, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import coverImg from '../assets/perrettscover.jpeg';

interface SalonSlide {
  title: string;
  price: string;
  description: string;
  footer: string;
}

const SALON_SLIDES: SalonSlide[][] = [
  [
    {
      title: 'Cut & Blow Dry',
      price: 'From £51',
      description:
        'Precision short or long cuts and blow drys tailored to natural movement, face shape, and everyday wear.',
      footer: 'Stylist, Senior & Manager tiers',
    },
    {
      title: 'Balayage & Colour',
      price: 'From £65',
      description:
        'Dimensional balayage, full or half head foils, root retouches, and glossing toners for healthy shine.',
      footer: '48h skin test required',
    },
    {
      title: 'Lashes & Brows',
      price: 'From £14',
      description:
        'Classic, hybrid, and Russian lash sets alongside lash lifts, brow lamination, tinting, and HD Brows.',
      footer: 'Beauty by Eve · Full sets & infills',
    },
  ],
  [
    {
      title: 'BIAB Nails & Pedicures',
      price: 'From £18',
      description:
        'Strengthening BIAB manicures, gel toes, spa pedicures, and gentle removals finished with clean precision.',
      footer: 'Beauty by Eve · Hands & feet',
    },
    {
      title: 'Facials & Massage',
      price: 'From £35',
      description:
        'Restorative 60-minute facials alongside back, neck and shoulder, hot stone, and full body massages.',
      footer: 'Beauty by Eve · Skin & body',
    },
    {
      title: 'Styling & Hair Up',
      price: 'From £43',
      description:
        'Smooth salon blow drys, shampoo and sets, occasion hair up, and tailored re-styles.',
      footer: 'Hair Salon · Clevedon',
    },
  ],
];

export function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = SALON_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Editorial Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold border border-[#C5A880]/30 px-3.5 py-1.5 font-mono">
              <Scissors size={12} /> Hair &amp; Beauty Salon in Clevedon
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.98]">
              Hair &amp; beauty, <br />
              <span className="italic font-light text-[#C5A880]">quietly elevated.</span>
            </h1>

            <p className="text-lg text-[#121212]/70 max-w-xl font-light leading-relaxed pt-2">
              Perrett Neads is an independent Clevedon hair and beauty salon offering precision cutting, bespoke colour, lashes, brows, nails, and massage under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#121212] text-[#F7F4F0] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] transition-colors"
              >
                <span>Price List</span>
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

          {/* Visual Image Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE6DF] relative border border-[#121212]/10 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
                  alt="Perrett Neads hair and beauty salon in Clevedon"
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 bg-[#121212] text-[#F7F4F0]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] block font-mono">Clevedon</span>
                <span className="font-serif text-lg">Hair &amp; Beauty</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-[#EAE6DF]/60 border border-[#121212]/10">
                <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">Ethos</span>
                <span className="font-serif text-base block mt-1">Unhurried Care</span>
              </div>
              <div className="aspect-[3/4] overflow-hidden bg-[#EAE6DF] relative border border-[#121212]/10 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
                  alt="Hair colour and beauty treatments at Perrett Neads"
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Salon Pillar Strip */}
        <div className="mt-24 pt-8 border-t border-[#121212]/10 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          <div className="border-t border-[#C5A880]/60 pt-4 space-y-1.5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] block font-mono">
              01 · Consult
            </span>
            <span className="font-serif text-xl text-[#121212] block">Tailored Advice</span>
          </div>

          <div className="border-t border-[#121212]/15 pt-4 space-y-1.5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#121212]/45 block font-mono">
              02 · Hair
            </span>
            <span className="font-serif text-xl text-[#121212] block">Cut, Colour &amp; Tone</span>
          </div>

          <div className="border-t border-[#121212]/15 pt-4 space-y-1.5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#121212]/45 block font-mono">
              03 · Beauty
            </span>
            <span className="font-serif text-xl text-[#121212] block">Lashes, Nails &amp; Skin</span>
          </div>

          <div className="border-t border-[#121212]/15 pt-4 space-y-1.5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#121212]/45 block font-mono">
              04 · Care
            </span>
            <span className="font-serif text-xl text-[#121212] block">Lasting Results</span>
          </div>
        </div>
      </section>

      {/* Signature Hair & Beauty Slideshow */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="py-28 bg-[#EAE6DF]/50 border-y border-[#121212]/5 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block mb-3 font-mono">
                Salon Menu
              </span>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight">Hair &amp; Beauty</h2>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous services"
                  className="w-10 h-10 border border-[#121212]/15 bg-[#F7F4F0] text-[#121212] flex items-center justify-center hover:bg-[#121212] hover:text-[#F7F4F0] transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next services"
                  className="w-10 h-10 border border-[#121212]/15 bg-[#F7F4F0] text-[#121212] flex items-center justify-center hover:bg-[#121212] hover:text-[#F7F4F0] transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] hover:text-[#C5A880] transition-colors"
              >
                <span>Full Price List</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Sliding Track (3 cards per slide) */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {SALON_SLIDES.map((group, groupIdx) => (
                <div
                  key={groupIdx}
                  className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  {group.map((item) => (
                    <div
                      key={item.title}
                      className="bg-[#F7F4F0] p-8 border border-[#121212]/10 hover:border-[#C5A880] transition-colors flex flex-col justify-between space-y-8"
                    >
                      <div>
                        <div className="flex justify-between items-baseline gap-4 mb-2">
                          <h3 className="font-serif text-2xl">{item.title}</h3>
                          <span className="font-serif text-lg text-[#C5A880] shrink-0">{item.price}</span>
                        </div>
                        <p className="text-sm text-[#121212]/70 font-light">{item.description}</p>
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/40 pt-4 border-t border-[#121212]/5">
                        {item.footer}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-[#121212]/10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#121212]/50">
              0{slideIndex + 1} / 0{totalSlides}
            </span>
            <div className="flex items-center gap-2">
              {SALON_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 transition-all duration-300 ${
                    slideIndex === idx
                      ? 'w-8 bg-[#121212]'
                      : 'w-3 bg-[#121212]/20 hover:bg-[#C5A880]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Salon Ethos & Cover */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono">
              Our Salon
            </span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight">
              A family hair &amp; beauty salon built on care.
            </h2>
            <p className="text-[#121212]/80 font-light leading-relaxed">
              Located in Clevedon, Perrett Neads brings together experienced hairdressing and Beauty by Eve treatments in a relaxed, welcoming space where condition and detail always come first.
            </p>
            <div className="pt-2">
              <Link
                to="/philosophy"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] border-b border-[#121212]/30 pb-1 hover:border-[#121212] transition-colors"
              >
                <span>Our Philosophy</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="bg-[#121212] text-[#F7F4F0] p-8 md:p-10 relative overflow-hidden mt-6">
              <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                <Scissors size={200} className="stroke-[0.5]" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block mb-3">
                Client Note
              </span>
              <blockquote className="font-serif text-xl md:text-2xl italic leading-snug mb-5 text-[#EAE6DF]">
                "The most relaxed I've ever felt in a salon. The attention to detail with my colour, cut, and treatments is unmatched."
              </blockquote>
              <div className="text-xs uppercase tracking-widest text-[#C5A880] font-mono">
                — Verified Client Review
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#EAE6DF]/60 border border-[#121212]/10 p-8 md:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-full max-w-sm aspect-[4/3] overflow-hidden flex items-center justify-center">
              <img
                src={coverImg}
                alt="Perrett Neads Hair and Beauty Family Salon Clevedon"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <span className="mt-4 text-[10px] uppercase tracking-[0.25em] font-mono text-[#121212]/55">
              Clevedon · Hair &amp; Beauty Family Salon
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
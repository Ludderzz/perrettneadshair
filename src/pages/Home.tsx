import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Scissors, ArrowUpRight, ChevronLeft, ChevronRight, Star, Gift } from 'lucide-react';
import coverImg from '../assets/perrettscover.jpeg';
import teamBannerImg from '../assets/perrettslogo.jpeg';
import childSeatImg from '../assets/childseat.jpeg';
import bottomOneImg from '../assets/imageforbottom1.jpeg';
import bottomTwoImg from '../assets/imageforbottom2.jpeg';
import firstPicForBottomImg from '../assets/onepicforthebottom.jpeg';
import kaaralImg from '../assets/kaaral.jpeg';
import kaesoImg from '../assets/kaeso.jpeg';

const GIFT_CARD_URL =
  'https://s-iq.co/BookingPortal/dist/?salonid=3ffc3edc-965a-4028-b9e9-78d0b9a7c07a&tab=giftcards';

const BOOKAPPOINT =
  'https://s-iq.co/BookingPortal/dist/?salonid=3ffc3edc-965a-4028-b9e9-78d0b9a7c07a&tab=book';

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
      footer: 'Beauty · Full sets & infills',
    },
  ],
  [
    {
      title: 'BIAB Nails & Pedicures',
      price: 'From £18',
      description:
        'Strengthening BIAB manicures, gel toes, spa pedicures, and gentle removals finished with clean precision.',
      footer: 'Beauty · Hands & feet',
    },
    {
      title: 'Facials & Massage',
      price: 'From £35',
      description:
        'Restorative 60-minute facials alongside back, neck and shoulder, hot stone, and full body massages.',
      footer: 'Beauty · Skin & body',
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

const SALON_GALLERY = [
  {
    src: firstPicForBottomImg,
    alt: 'Inside Perrett Neads Hair and Beauty salon in Clevedon',
    tag: '01 · The Salon',
    caption: 'A calm, welcoming environment in the heart of Clevedon.',
    frameClass: 'aspect-[3/4]',
    imgClass: 'object-cover object-center',
  },
  {
    src: bottomOneImg,
    alt: 'Treatment bed and space inside Perrett Neads Hair and Beauty Clevedon',
    tag: '02 · Treatment Room',
    caption: 'Calm treatment space designed for unhurried beauty and relaxation appointments.',
    frameClass: 'aspect-[3/4]',
    imgClass: 'object-cover object-[50%_20%]',
  },
  {
    src: childSeatImg,
    alt: 'Children’s car styling chair at Perrett Neads Hair and Beauty in Clevedon',
    tag: '03 · Little Clients',
    caption: 'Dedicated styling seats made for comfortable, stress-free children’s cuts.',
    frameClass: 'aspect-[3/4]',
    imgClass: 'object-cover object-center',
  },
  {
    src: bottomTwoImg,
    alt: 'Lounge and waiting seating inside Perrett Neads Clevedon',
    tag: '04 · Salon Lounge',
    caption: 'A relaxed, comfortable seating area for everyone visiting the salon.',
    frameClass: 'aspect-[3/4]',
    imgClass: 'object-cover object-[50%_35%]',
  },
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
              <a
                href={BOOKAPPOINT}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#121212]/20 text-[#121212] px-8 py-4 text-xs uppercase tracking-widest font-medium hover:border-[#121212] transition-colors"
              >
                Book Appointment
              </a>
              <a
                href={GIFT_CARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C5A880] text-[#121212] px-7 py-4 text-xs uppercase tracking-widest font-medium hover:bg-[#C5A880] hover:text-[#F7F4F0] transition-colors"
              >
                <Gift size={14} className="text-[#C5A880]" />
                <span>Buy Gift Card</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Google Rating + Brands We Use Strip */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 border-t border-[#121212]/10">
              <div className="flex items-center gap-3 text-xs font-mono text-[#121212]/65">
                <div className="inline-flex items-center gap-1 text-[#C5A880]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={13} className="fill-[#C5A880] text-[#C5A880]" />
                  ))}
                </div>
                <span className="tracking-wide">
                  <strong className="font-semibold text-[#121212]">4.8</strong> on Google from{' '}
                  <strong className="font-semibold text-[#121212]">105</strong> reviews
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#121212]/50">
                  We use:
                </span>
                <div className="flex items-center gap-3">
                  <div className="bg-[#EAE6DF]/75 border border-[#121212]/10 px-3.5 py-2 h-12 flex items-center justify-center">
                    <img
                      src={kaaralImg}
                      alt="Kaaral hair and beauty products used in salon"
                      className="h-8 w-auto max-w-[115px] object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="bg-[#EAE6DF]/75 border border-[#121212]/10 px-3.5 py-2 h-12 flex items-center justify-center">
                    <img
                      src={kaesoImg}
                      alt="Kaeso natural skin and beauty products used in salon"
                      className="h-8 w-auto max-w-[115px] object-contain mix-blend-multiply"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Salon Cover */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#EAE6DF]/65 border border-[#121212]/10 p-5 sm:p-7 flex items-center justify-center">
              <div className="w-full max-w-[380px] aspect-[4/3] overflow-hidden flex items-center justify-center">
                <img
                  src={coverImg}
                  alt="Perrett Neads Hair and Beauty Salon Clevedon"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-[#121212] text-[#F7F4F0]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] block font-mono">
                  Clevedon
                </span>
                <span className="font-serif text-lg">Hair &amp; Beauty</span>
              </div>
              <div className="p-5 bg-[#EAE6DF]/60 border border-[#121212]/10">
                <span className="text-[10px] uppercase tracking-widest text-[#121212]/50 block font-mono">
                  Ethos
                </span>
                <span className="font-serif text-lg block">Family friendly focus with excellent hair and beauty services</span>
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

      {/* Salon Ethos & Emblem */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono">
              Our Salon
            </span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-tight">
              A hair &amp; beauty salon built on care.
            </h2>
            <p className="text-[#121212]/80 font-light leading-relaxed">
              Located in Clevedon, Perrett Neads brings together experienced hairdressing and Beauty treatments in a relaxed, welcoming space where condition and detail always come first.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                to="/philosophy"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] border-b border-[#121212]/30 pb-1 hover:border-[#121212] transition-colors"
              >
                <span>Our Philosophy</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={GIFT_CARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#121212] border-b border-[#C5A880] pb-1 hover:text-[#C5A880] transition-colors"
              >
                <Gift size={13} className="text-[#C5A880]" />
                <span>Buy Gift Card</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="bg-[#121212] text-[#F7F4F0] p-8 md:p-10 relative overflow-hidden mt-6">
              <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                <Scissors size={200} className="stroke-[0.5]" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block mb-3">
                Client Note · 4.8★ (105 Google Reviews)
              </span>
              <blockquote className="font-serif text-xl md:text-2xl italic leading-snug mb-5 text-[#EAE6DF]">
                "The most relaxed I've ever felt in a salon. The attention to detail with my colour, cut, and treatments is unmatched."
              </blockquote>
              <div className="text-xs uppercase tracking-widest text-[#C5A880] font-mono">
                — Verified Google Client Review
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#EAE6DF]/60 border border-[#121212]/10 p-8 md:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-full max-w-[440px] aspect-square flex items-center justify-center">
              <img
                src={teamBannerImg}
                alt="Perrett Neads Hair and Beauty emblem"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <span className="mt-5 text-[10px] uppercase tracking-[0.25em] font-mono text-[#121212]/55">
              Clevedon · Hair &amp; Beauty
            </span>
          </div>
        </div>

        {/* Inside the Salon Gallery */}
        <div className="mt-24 pt-16 border-t border-[#121212]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold font-mono block">
                Inside the Salon
              </span>
              <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-[#121212]">
                Thoughtful details throughout.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SALON_GALLERY.map((photo) => (
              <figure
                key={photo.tag}
                className="bg-[#EAE6DF]/55 border border-[#121212]/10 overflow-hidden flex flex-col justify-between group"
              >
                <div className={`${photo.frameClass} overflow-hidden bg-[#EAE6DF]`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full h-full ${photo.imgClass} group-hover:scale-105 transition-transform duration-700`}
                  />
                </div>
                <figcaption className="p-5 space-y-1.5 border-t border-[#121212]/10 bg-[#F7F4F0]">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-mono block">
                    {photo.tag}
                  </span>
                  <p className="text-xs text-[#121212]/70 font-light leading-relaxed">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
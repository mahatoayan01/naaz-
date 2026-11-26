import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  ExternalLink,
  Instagram,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  customerReviews,
  faqs,
  instagramPosts,
  openingHours,
  packagesAndOffers,
  salonInfo,
  salonPhotos,
  services,
  teamMembers,
} from '../data/siteData';
import { useSalon } from '../context/SalonContext';
import ImageWithBadge from '../components/ImageWithBadge';

export default function HomePage() {
  const { selectedServiceIds, toggleServiceInBooking } = useSalon();
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const popularServices = services.filter((s) => s.popular);

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION: Editorial Split + Signature Arched Mirror Frame */}
      <section className="relative border-b border-[#E2D6C5] bg-gradient-to-b from-[#FAF6F0] via-[#FAF6F0] to-[#F2EAE0] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Hero Copy */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B88B4A]/50 bg-[#F2EAE0] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#163A6B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B82030]" />
              <span>{salonInfo.audience} · Dongri, Mumbai</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#1B1917] sm:text-5xl lg:text-6xl">
              Refined <em className="font-normal italic text-[#163A6B]">radiance</em>,{' '}
              crafted in the heart of Dongri.
            </h1>

            <p className="mt-3 text-sm font-medium text-[#B88B4A]">
              {salonInfo.devanagariName} · Led by {salonInfo.ownerName}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C554E] sm:text-lg">
              {salonInfo.subTagline}
            </p>

            {/* Rating Chip */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E2D6C5] bg-white/80 px-4 py-2.5 shadow-xs">
                <div className="flex items-center gap-0.5 text-[#B88B4A]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < 4 ? 'fill-[#B88B4A]' : 'fill-[#B88B4A]/40'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#1B1917] tabular-nums">
                  {salonInfo.rating}
                </span>
                <span className="text-xs text-[#5C554E]">
                  ({salonInfo.reviewCount} Google reviews)
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C554E]">
                <Clock className="h-4 w-4 text-[#163A6B]" />
                Tue–Sun · 12:00 PM – 8:00 PM
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-md transition hover:bg-[#0E2546]"
              >
                <CalendarHeart className="h-4 w-4 text-[#D8B782]" />
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#163A6B] bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#163A6B] transition hover:bg-[#163A6B] hover:text-[#FAF6F0]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Hero Visual: Real Arched Mirror Salon Interior */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
            <div className="relative p-3">
              {/* Outer thin brass arch keyline */}
              <div className="arch-frame pointer-events-none absolute inset-0 border border-[#B88B4A]/70" />
              <div className="arch-frame group relative aspect-[4/5] overflow-hidden border-2 border-[#E2D6C5] bg-[#E8DDD0] shadow-xl">
                <ImageWithBadge
                  src="/images/naaz-interior-mirrors-01.jpg"
                  alt="Inside Naaz Beauty parlour featuring arched brass mirrors, warm lighting, and styling stations"
                  sample={false}
                  eager={true}
                  showBadge={false}
                />
              </div>

              {/* Floating Sapphire Velvet Glass Card */}
              <div className="animate-float-slow absolute -bottom-3 -left-2 right-6 rounded-2xl border border-[#D8B782]/60 bg-[#163A6B]/95 p-4 text-[#FAF6F0] shadow-xl backdrop-blur-md sm:-left-6 sm:right-auto sm:w-80">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8B782]">
                  Real Salon Interior · Sandhurst Rd / Dongri
                </p>
                <p className="mt-1 font-display text-xl font-medium">
                  {salonInfo.ownerName}
                </p>
                <p className="mt-1 text-xs text-[#E8DDD0]">
                  Rehmat Bai Habib House, 1st Floor · Navroji Hill Rd 2
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Hero Credential Strip */}
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 rounded-2xl border border-[#E2D6C5] bg-white/75 p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3 px-2 py-1">
              <Sparkles className="h-5 w-5 shrink-0 text-[#B88B4A]" />
              <div>
                <p className="text-xs font-semibold text-[#1B1917]">Ladies-Only Parlour</p>
                <p className="text-[11px] text-[#5C554E]">Private comfort &amp; hygienic tools</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 py-1">
              <Clock className="h-5 w-5 shrink-0 text-[#163A6B]" />
              <div>
                <p className="text-xs font-semibold text-[#1B1917]">Open Tue – Sun</p>
                <p className="text-[11px] text-[#5C554E]">12:00 PM – 8:00 PM · Mon Closed</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 py-1">
              <CreditCard className="h-5 w-5 shrink-0 text-[#B88B4A]" />
              <div>
                <p className="text-xs font-semibold text-[#1B1917]">Google Pay &amp; Cards</p>
                <p className="text-[11px] text-[#5C554E]">Debit cards, GPay &amp; Cash accepted</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 py-1">
              <MapPin className="h-5 w-5 shrink-0 text-[#163A6B]" />
              <div>
                <p className="text-xs font-semibold text-[#1B1917]">Dongri, Mumbai 400009</p>
                <p className="text-[11px] text-[#5C554E]">Plus Code: XR5P+WW</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION: Story + Real Lounge & Wash Bay Photos */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Dual Real Salon Photo Collage */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="group aspect-[3/4] overflow-hidden rounded-2xl border border-[#E2D6C5] shadow-md">
              <ImageWithBadge
                src="/images/naaz-waiting-lounge-04.jpg"
                alt="Royal blue quilted velvet chairs inside Naaz Beauty parlour"
                sample={false}
              />
            </div>
            <div className="group mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-[#E2D6C5] shadow-md">
              <ImageWithBadge
                src="/images/naaz-wash-station-03.jpg"
                alt="Reclining shampoo station and waiting area inside Naaz Beauty parlour"
                sample={false}
              />
            </div>
          </div>

          {/* Editorial Copy & Honest Stat Tiles */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
              About the Parlour
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
              Warm hospitality, brass-lit arches &amp; royal blue comfort.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C554E] sm:text-base">
              Located on the 1st floor of Rehmat Bai Habib House on Navroji Hill Road 2 in
              Dongri, <strong className="text-[#1B1917]">{salonInfo.name}</strong> ({salonInfo.signboardName})
              is a dedicated ladies beauty and bridal parlour led by{' '}
              <strong className="text-[#1B1917]">{salonInfo.ownerName}</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554E] sm:text-base">
              Clients frequently highlight the clean, hygienic environment, cordial staff,
              Korean rice facials, waxing, threading, hair washes, and bridal preparations.
            </p>

            {/* 2x2 Honest Stat Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/70 p-4">
                <p className="font-display text-3xl font-semibold text-[#163A6B] tabular-nums">
                  {salonInfo.rating} ★
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C554E]">
                  Google Maps Rating ({salonInfo.reviewCount} reviews)
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/70 p-4">
                <p className="font-display text-3xl font-semibold text-[#163A6B]">
                  5 Categories
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C554E]">
                  Skin, Bridal, Hair, Nails &amp; Threading/Waxing
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/70 p-4">
                <p className="font-display text-3xl font-semibold text-[#163A6B]">
                  100% Ladies
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C554E]">
                  Private ladies parlour atmosphere
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-[#B88B4A] bg-[#FAF6F0] p-4">
                <p className="font-display text-2xl font-semibold text-[#B88B4A]">
                  {salonInfo.yearsInBusinessPlaceholder}
                </p>
                <p className="mt-1 text-[11px] text-[#5C554E]">
                  Editable placeholder in src/data/siteData.js
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR SERVICES */}
      <section className="border-y border-[#E2D6C5] bg-[#F2EAE0]/65 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
                Signature Treatments
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
                Popular Services at Naaz
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5C554E]">
                Services confirmed from Naaz Beauty parlour’s Google Maps reviews. Photos marked
                “Sample Image” are placeholders ready for you to swap with your own photos.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#163A6B] transition hover:bg-[#163A6B] hover:text-[#FAF6F0]"
            >
              View All {services.length} Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => {
              const isAdded = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#B88B4A] hover:shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithBadge
                      src={service.image}
                      alt={service.alt}
                      sample={service.sample}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                        {service.category}
                      </span>
                      <span className="text-xs font-semibold text-[#163A6B] tabular-nums">
                        {service.priceLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1B1917]">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C554E]">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E2D6C5] pt-4">
                      <span className="text-xs text-[#5C554E]">{service.duration}</span>
                      <button
                        type="button"
                        onClick={() => toggleServiceInBooking(service.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                          isAdded
                            ? 'bg-[#163A6B] text-[#FAF6F0]'
                            : 'border border-[#163A6B] text-[#163A6B] hover:bg-[#163A6B] hover:text-[#FAF6F0]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#D8B782]" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Add to booking
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PACKAGES & OFFERS (Editable Placeholders) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
              Packages &amp; Offers
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
              Bridal, Party &amp; Custom Care Packages
            </h2>
            <p className="mt-2 text-sm text-[#5C554E]">
              Fixed package pricing was not published on Google Maps. Customize these
              cards directly inside <code className="rounded bg-[#F2EAE0] px-1.5 py-0.5 text-xs">src/data/siteData.js</code>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {packagesAndOffers.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-6 transition ${
                  index === 0
                    ? 'velvet-quilt border-[#B88B4A] text-[#FAF6F0] shadow-lg'
                    : 'border-[#E2D6C5] bg-[#F2EAE0]/60 text-[#1B1917]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      index === 0
                        ? 'bg-[#D8B782] text-[#1B1917]'
                        : 'border border-[#B88B4A]/50 bg-[#FAF6F0] text-[#163A6B]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <span
                    className={`text-xs ${
                      index === 0 ? 'text-[#D8B782]' : 'text-[#5C554E]'
                    }`}
                  >
                    {pkg.audience}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold">
                  {pkg.title}
                </h3>
                <p
                  className={`mt-2 text-lg font-semibold ${
                    index === 0 ? 'text-[#D8B782]' : 'text-[#163A6B]'
                  }`}
                >
                  {pkg.priceLabel}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    index === 0 ? 'text-[#E8DDD0]' : 'text-[#5C554E]'
                  }`}
                >
                  {pkg.summary}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-current/15 pt-4 text-sm">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          index === 0 ? 'text-[#D8B782]' : 'text-[#163A6B]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/book"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    index === 0
                      ? 'bg-[#FAF6F0] text-[#163A6B] hover:bg-[#D8B782]'
                      : 'bg-[#163A6B] text-[#FAF6F0] hover:bg-[#0E2546]'
                  }`}
                >
                  Enquire / Book Slot
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REAL PARLOUR GALLERY (5 Google Maps Photos) */}
      <section className="border-y border-[#E2D6C5] bg-[#F2EAE0]/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
                Real Salon Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
                Inside Naaz Beauty parlour
              </h2>
              <p className="mt-2 text-sm text-[#5C554E]">
                Verified photographs directly from the Google Maps listing. Click any
                photo to enlarge.
              </p>
            </div>
            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#163A6B] hover:underline"
            >
              View on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {salonPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className={`group text-left overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] shadow-xs transition hover:border-[#B88B4A] hover:shadow-md ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={`${idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'} overflow-hidden`}>
                  <ImageWithBadge
                    src={photo.image}
                    alt={photo.alt}
                    sample={photo.sample}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold text-[#1B1917]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C554E]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET THE TEAM (Neutral Imagery & Real Proprietor Name) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
              Meet the Team
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
              Led by {salonInfo.ownerName}
            </h2>
            <p className="mt-2 text-sm text-[#5C554E]">
              Using neutral parlour visuals until you upload real team portraits in{' '}
              <code className="rounded bg-[#F2EAE0] px-1.5 py-0.5 text-xs">src/data/siteData.js</code>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-4 shadow-xs"
              >
                <div className="arch-frame-sm aspect-[4/3] overflow-hidden border border-[#B88B4A]/40">
                  <ImageWithBadge
                    src={member.image}
                    alt={member.alt}
                    sample={member.sample}
                    showBadge={false}
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#1B1917]">
                      {member.name}
                    </h3>
                    {member.isPlaceholder && (
                      <span className="rounded-full border border-dashed border-[#B88B4A] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B88B4A]">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#163A6B]">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C554E]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. REAL CUSTOMER REVIEWS (Google Maps Verbatim) */}
      <section className="border-y border-[#E2D6C5] bg-[#F2EAE0]/65 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Rating Breakdown Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88B4A]">
                  Verified Google Maps Reviews
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-semibold text-[#163A6B] tabular-nums">
                    {salonInfo.rating}
                  </span>
                  <div>
                    <div className="flex text-[#B88B4A]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < 4 ? 'fill-[#B88B4A]' : 'fill-[#B88B4A]/40'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-[#5C554E]">
                      Based on {salonInfo.reviewCount} real reviews
                    </p>
                  </div>
                </div>

                {/* Star Bars */}
                <div className="mt-6 space-y-2">
                  {salonInfo.ratingBreakdown.map((row) => {
                    const pct = Math.round((row.count / salonInfo.reviewCount) * 100);
                    return (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="w-8 font-medium text-[#1B1917] tabular-nums">
                          {row.stars} ★
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E8DDD0]">
                          <div
                            className="h-full rounded-full bg-[#163A6B]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-6 text-right text-[#5C554E] tabular-nums">
                          {row.count}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <a
                  href={salonInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#163A6B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#163A6B] transition hover:bg-[#163A6B] hover:text-[#FAF6F0]"
                >
                  Read All Reviews on Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Real Verbatim Review Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {customerReviews.slice(0, 6).map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex text-[#B88B4A]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-[#B88B4A]" />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#5C554E]">{rev.date}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#1B1917]">
                      “{rev.text}”
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#E2D6C5] pt-3">
                    <p className="text-xs font-semibold text-[#163A6B]">{rev.author}</p>
                    {(rev.services || rev.priceHint) && (
                      <p className="mt-0.5 text-[11px] text-[#5C554E]">
                        {rev.services}
                        {rev.priceHint ? ` · ${rev.priceHint}` : ''}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM POSTS SECTION (@naaz_exclusive) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
                Social &amp; Updates
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
                Follow {salonInfo.instagramHandle}
              </h2>
              <p className="mt-2 text-sm text-[#5C554E]">
                Instagram handle printed on the Naaz Parlour signboard and salon photos.
              </p>
            </div>
            <a
              href={salonInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition hover:bg-[#0E2546]"
            >
              <Instagram className="h-4 w-4 text-[#D8B782]" />
              Open Instagram
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] shadow-xs transition hover:border-[#B88B4A]"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithBadge
                    src={post.image}
                    alt={post.caption}
                    sample={post.sample}
                  />
                </div>
                <div className="p-3.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B88B4A]">
                    {post.tag}
                  </span>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C554E]">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. OPENING HOURS & FAQ */}
      <section className="border-t border-[#E2D6C5] bg-[#F2EAE0]/65 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Opening Hours */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88B4A]">
                Weekly Schedule
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917]">
                Opening Hours
              </h2>
              <ul className="mt-5 divide-y divide-[#E2D6C5]">
                {openingHours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="font-medium text-[#1B1917]">{item.day}</span>
                    <span
                      className={`tabular-nums ${
                        item.isOpen
                          ? 'text-[#163A6B] font-semibold'
                          : 'font-semibold text-[#B82030]'
                      }`}
                    >
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] hover:bg-[#0E2546]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D8B782]" />
                  Directions &amp; Map
                </Link>
                <Link
                  to="/owner-login"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D6C5] px-4 py-2.5 text-xs font-medium text-[#5C554E] hover:border-[#B88B4A] hover:text-[#163A6B]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#B88B4A]" />
                  Owner Portal
                </Link>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88B4A]">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917]">
              Before Your Visit
            </h2>

            <div className="mt-6 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#1B1917]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#163A6B] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E2D6C5] px-5 py-4 text-sm leading-relaxed text-[#5C554E]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Real Google Maps Photos */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-[#FAF6F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.alt}
              className="max-h-[75vh] w-full object-contain bg-[#1B1917]"
            />
            <div className="p-4">
              <p className="font-display text-xl font-semibold text-[#1B1917]">
                {lightboxPhoto.title}
              </p>
              <p className="text-xs text-[#5C554E]">
                {lightboxPhoto.caption} · Source: {lightboxPhoto.source}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

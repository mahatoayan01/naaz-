import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, Check, Clock, Plus } from 'lucide-react';
import { serviceCategories, services } from '../data/siteData';
import { useSalon } from '../context/SalonContext';
import ImageWithBadge from '../components/ImageWithBadge';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { selectedServiceIds, toggleServiceInBooking } = useSalon();

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((item) => item.category === activeCategory);

  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
            Service Menu
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1B1917] sm:text-5xl">
            Curated Beauty &amp; Bridal Care
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C554E] sm:text-base">
            Every category below reflects treatments documented on Naaz Beauty parlour’s
            Google Maps listing. Services without published rates show{' '}
            <strong className="text-[#1B1917]">“Add price here”</strong> so you can update
            them anytime in <code className="rounded bg-[#F2EAE0] px-1.5 py-0.5 text-xs">src/data/siteData.js</code>.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Service categories">
          {serviceCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  isActive
                    ? 'bg-[#163A6B] text-[#FAF6F0] shadow-xs'
                    : 'border border-[#E2D6C5] bg-[#FAF6F0] text-[#5C554E] hover:border-[#B88B4A] hover:text-[#163A6B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const isAdded = selectedServiceIds.includes(service.id);
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] shadow-xs transition hover:border-[#B88B4A] hover:shadow-md"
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
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        service.price ? 'text-[#163A6B]' : 'text-[#B88B4A]'
                      }`}
                    >
                      {service.priceLabel}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#1B1917]">
                    {service.name}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C554E]">
                    {service.description}
                  </p>

                  {service.priceNote && (
                    <p className="mt-2 text-[11px] italic text-[#5C554E]">
                      {service.priceNote}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-[#E2D6C5] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#5C554E]">
                      <Clock className="h-3.5 w-3.5 text-[#B88B4A]" />
                      {service.duration}
                    </span>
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

        {/* Calm Hairline Directory Summary */}
        <div className="mt-16 rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/65 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#1B1917] sm:text-3xl">
            At-a-Glance Ritual Directory
          </h2>
          <div className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {filteredServices.map((item) => (
              <div
                key={`dir-${item.id}`}
                className="flex items-center justify-between gap-4 border-b border-[#E2D6C5] py-2.5 text-sm"
              >
                <div>
                  <p className="font-medium text-[#1B1917]">{item.name}</p>
                  <p className="text-xs text-[#5C554E]">
                    {item.category} · {item.duration}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-[#163A6B] tabular-nums">
                  {item.priceLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Proceed to Booking Banner */}
        {selectedServiceIds.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#B88B4A] bg-[#163A6B] p-5 text-[#FAF6F0] sm:flex-row">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8B782]">
                Booking Selection Ready
              </p>
              <p className="mt-0.5 text-sm">
                You have <strong>{selectedServiceIds.length}</strong>{' '}
                {selectedServiceIds.length === 1 ? 'service' : 'services'} ready to schedule.
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#163A6B] transition hover:bg-[#D8B782]"
            >
              <CalendarHeart className="h-4 w-4" />
              Continue to Booking
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

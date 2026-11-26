import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { openingHours, salonInfo } from '../data/siteData';
import ImageWithBadge from '../components/ImageWithBadge';

export default function LocationPage() {
  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
            Visit the Parlour
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1B1917] sm:text-5xl">
            Location &amp; Directions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C554E] sm:text-base">
            Find {salonInfo.name} in Dongri / Umerkhadi near Sandhurst Road, Mumbai.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Embedded Map */}
          <div className="overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0] shadow-sm lg:col-span-7">
            <iframe
              title="Naaz Beauty parlour Google Map"
              src={salonInfo.googleMapsEmbedUrl}
              className="h-[380px] w-full border-0 sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Address, Directions & Signboard */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                {salonInfo.name} ({salonInfo.devanagariName})
              </h2>
              <p className="mt-1 text-xs font-medium text-[#B88B4A]">
                {salonInfo.ownerName}
              </p>

              <div className="mt-5 space-y-3 text-sm text-[#5C554E]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#163A6B]" />
                  <div>
                    <p className="font-medium text-[#1B1917]">{salonInfo.addressLine1}</p>
                    <p>{salonInfo.addressLine2}</p>
                    <p className="mt-1 text-xs text-[#B88B4A]">
                      Plus Code: {salonInfo.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#163A6B]" />
                  <a
                    href={salonInfo.phoneHref}
                    className="font-medium text-[#1B1917] hover:text-[#163A6B] tabular-nums"
                  >
                    {salonInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={salonInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#163A6B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition hover:bg-[#0E2546]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D8B782]" />
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={salonInfo.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#163A6B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#163A6B] transition hover:bg-[#163A6B] hover:text-[#FAF6F0]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Parlour
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/70 p-6">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#B88B4A]" />
                <h3 className="font-display text-2xl font-semibold text-[#1B1917]">
                  Opening Hours
                </h3>
              </div>
              <ul className="mt-4 divide-y divide-[#E2D6C5] text-sm">
                {openingHours.map((row) => (
                  <li key={row.day} className="flex items-center justify-between py-2">
                    <span className="text-[#1B1917]">{row.day}</span>
                    <span
                      className={`tabular-nums ${
                        row.isOpen
                          ? 'font-medium text-[#163A6B]'
                          : 'font-semibold text-[#B82030]'
                      }`}
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Signboard Recognition Photo */}
        <div className="mt-10 grid items-center gap-6 rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 sm:grid-cols-12">
          <div className="group aspect-[16/10] overflow-hidden rounded-xl border border-[#E2D6C5] sm:col-span-5">
            <ImageWithBadge
              src="/images/naaz-exterior-signboard-05.jpg"
              alt="Exterior signboard of Naaz Parlour in Dongri showing Mrs. Nazma Yakub"
              sample={false}
            />
          </div>
          <div className="sm:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88B4A]">
              How to Spot the Entrance
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#1B1917]">
              Look for the Royal Blue &amp; Crimson “Naaz Parlour / नाझ पार्लर” Signboard
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5C554E]">
              Head up to the <strong>1st Floor, Room No. 16</strong> at Rehmat Bai Habib
              House on Navroji Hill Road 2. If you need help finding the building, tap Call
              or WhatsApp and our staff will guide you right up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

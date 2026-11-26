import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { openingHours, salonInfo } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="velvet-quilt border-t border-[#B88B4A]/40 text-[#FAF6F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-t-full rounded-b-md border border-[#D8B782] bg-[#0E2546] font-display text-xl font-semibold text-[#FAF6F0]">
                N
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-wide">
                  {salonInfo.name}
                </h3>
                <p className="text-xs text-[#D8B782]">
                  {salonInfo.devanagariName} · {salonInfo.ownerName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#E8DDD0]">
              {salonInfo.audience} in Dongri, Umerkhadi, Mumbai. Rated{' '}
              <strong className="text-[#FAF6F0]">{salonInfo.rating}★</strong> across{' '}
              {salonInfo.reviewCount} Google Maps reviews.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B782]/40 bg-[#0E2546]/70 px-3.5 py-1.5 text-xs text-[#FAF6F0] transition hover:border-[#D8B782]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D8B782]" />
                {salonInfo.instagramHandle}
              </a>
              <a
                href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
                  salonInfo.whatsappMessage
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B782]/40 bg-[#0E2546]/70 px-3.5 py-1.5 text-xs text-[#FAF6F0] transition hover:border-[#D8B782]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D8B782]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B782]">
              Explore Pages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DDD0]">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/services" className="hover:text-white">Services &amp; Menu</Link></li>
              <li><Link to="/location" className="hover:text-white">Location &amp; Map</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Parlour</Link></li>
              <li><Link to="/book" className="hover:text-white">Book Appointment</Link></li>
              <li><Link to="/owner-login" className="hover:text-white">Owner Portal</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B782]">
              Opening Hours
            </h4>
            <ul className="mt-4 space-y-1.5 text-sm text-[#E8DDD0]">
              {openingHours.map((row) => (
                <li key={row.day} className="flex items-center justify-between gap-4">
                  <span>{row.day}</span>
                  <span
                    className={`tabular-nums ${
                      row.isOpen ? 'text-[#FAF6F0]' : 'font-medium text-[#D8B782]'
                    }`}
                  >
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B782]">
              Visit Us
            </h4>
            <div className="mt-4 space-y-3 text-sm text-[#E8DDD0]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B782]" />
                <span>{salonInfo.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D8B782]" />
                <a href={salonInfo.phoneHref} className="hover:text-white tabular-nums">
                  {salonInfo.phoneDisplay}
                </a>
              </p>
              <a
                href={salonInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8B782] px-4 py-2 text-xs font-medium text-[#FAF6F0] transition hover:bg-[#D8B782] hover:text-[#1B1917]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#E8DDD0]/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {salonInfo.name} · Dongri, Mumbai. Interactive Demo Website.
          </p>
          <p>Accepted at parlour: {salonInfo.paymentsAccepted.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { CalendarHeart, MessageCircle, Phone } from 'lucide-react';
import { salonInfo } from '../data/siteData';
import { useSalon } from '../context/SalonContext';

export default function FloatingActions() {
  const { pathname } = useLocation();
  const { selectedServiceIds } = useSalon();
  const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(
    salonInfo.whatsappMessage
  )}`;

  const hideStickyBook =
    pathname === '/book' ||
    pathname === '/owner-login' ||
    pathname === '/owner-dashboard';

  return (
    <>
      {/* Floating WhatsApp & Call Cluster */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2.5 lg:bottom-6 lg:right-6">
        <a
          href={salonInfo.phoneHref}
          aria-label={`Call ${salonInfo.name}`}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B88B4A] bg-[#FAF6F0] text-[#163A6B] shadow-lg transition hover:scale-105 hover:bg-[#F2EAE0]"
          title={`Call ${salonInfo.phoneDisplay}`}
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#163A6B] text-[#FAF6F0] shadow-lg ring-2 ring-[#D8B782]/60 transition hover:scale-105 hover:bg-[#0E2546]"
          title="WhatsApp Naaz Beauty parlour"
        >
          <MessageCircle className="h-5 w-5 text-[#D8B782]" />
        </a>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      {!hideStickyBook && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2D6C5] bg-[#FAF6F0]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="text-xs leading-tight">
              <p className="font-semibold text-[#1B1917]">{salonInfo.name}</p>
              <p className="text-[#5C554E]">
                Tue–Sun · 12–8 PM
                {selectedServiceIds.length > 0
                  ? ` · ${selectedServiceIds.length} selected`
                  : ''}
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#163A6B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] shadow-sm"
            >
              <CalendarHeart className="h-3.5 w-3.5 text-[#D8B782]" />
              Book Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

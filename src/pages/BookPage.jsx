import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  CreditCard,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { salonInfo, services, teamMembers, timeSlots } from '../data/siteData';
import { useSalon } from '../context/SalonContext';

function getNextOpenDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  // Monday (day 1) is closed at Naaz Beauty parlour
  if (date.getDay() === 1) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

export default function BookPage() {
  const {
    selectedServices,
    selectedServiceIds,
    addServiceToBooking,
    removeServiceFromBooking,
    createBooking,
  } = useSalon();

  const [date, setDate] = useState(getNextOpenDate);
  const [timeSlot, setTimeSlot] = useState(timeSlots[2]);
  const [stylist, setStylist] = useState('Mrs. Nazma Yakub');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Google Pay (Demo)');
  const [demoCardLast4, setDemoCardLast4] = useState('4242');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const isMonday = useMemo(() => {
    if (!date) return false;
    const d = new Date(`${date}T12:00:00`);
    return d.getDay() === 1;
  }, [date]);

  const knownSubtotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + (s.price || 0), 0),
    [selectedServices]
  );

  const hasCustomPriceItems = useMemo(
    () => selectedServices.some((s) => !s.price),
    [selectedServices]
  );

  const availableToAdd = services.filter(
    (s) => !selectedServiceIds.includes(s.id)
  );

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (selectedServices.length === 0) {
      setErrorMsg('Please select at least one service to book.');
      return;
    }
    if (isMonday) {
      setErrorMsg('Naaz Beauty parlour is closed on Mondays. Please choose Tuesday–Sunday.');
      return;
    }

    const amountLabel =
      knownSubtotal > 0
        ? hasCustomPriceItems
          ? `₹${knownSubtotal.toLocaleString('en-IN')} (+ items confirmed at salon)`
          : `₹${knownSubtotal.toLocaleString('en-IN')}`
        : 'Confirmed at salon';

    const booking = createBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceNames: selectedServices.map((s) => s.name),
      date,
      timeSlot,
      stylist,
      notes: notes.trim(),
      amount: knownSubtotal,
      amountLabel,
      paymentMethod,
      paymentStatus:
        paymentMethod === 'Pay at Parlour' ? 'Pay at Parlour' : 'Demo Paid',
    });

    setConfirmedBooking(booking);
  };

  if (confirmedBooking) {
    return (
      <div className="pb-24 pt-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#B88B4A] bg-[#FAF6F0] p-8 shadow-md">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-[#163A6B]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88B4A]">
                  Demo Booking Confirmed
                </p>
                <h1 className="font-display text-3xl font-semibold text-[#1B1917]">
                  Booking ID: {confirmedBooking.id}
                </h1>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#B88B4A]/50 bg-[#F2EAE0] px-4 py-3 text-xs font-medium text-[#163A6B]">
              Demo payment, no real money is charged. Your appointment is saved locally in
              this browser and is now visible in the Owner Dashboard.
            </div>

            <dl className="mt-6 space-y-3 border-t border-[#E2D6C5] pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Client Name</dt>
                <dd className="font-semibold text-[#1B1917]">{confirmedBooking.customerName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Mobile</dt>
                <dd className="font-semibold text-[#1B1917] tabular-nums">{confirmedBooking.customerPhone}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Date &amp; Time</dt>
                <dd className="font-semibold text-[#163A6B] tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Stylist</dt>
                <dd className="font-semibold text-[#1B1917]">{confirmedBooking.stylist}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Services</dt>
                <dd className="text-right font-semibold text-[#1B1917]">
                  {confirmedBooking.serviceNames.join(', ')}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C554E]">Demo Payment</dt>
                <dd className="font-semibold text-[#163A6B]">
                  {confirmedBooking.paymentMethod} · {confirmedBooking.amountLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/owner-login"
                className="rounded-full bg-[#163A6B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#0E2546]"
              >
                View in Owner Dashboard
              </Link>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="rounded-full border border-[#163A6B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#163A6B]"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
            Appointment &amp; Demo Checkout
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1B1917] sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
            Open Tuesday to Sunday, 12:00 PM – 8:00 PM (Closed Mondays). Select your
            treatments, preferred time slot, and complete the demo checkout.
          </p>
        </div>

        <form onSubmit={handleConfirmBooking} className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Selected Services + Date/Time + Client Info */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Selected Services */}
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                  1. Selected Services ({selectedServices.length})
                </h2>
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#163A6B] hover:underline"
                >
                  Browse Full Menu
                </Link>
              </div>

              {selectedServices.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-[#B88B4A] bg-[#F2EAE0]/60 p-4 text-sm text-[#5C554E]">
                  No services selected yet. Choose from the quick-add list below.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E2D6C5]">
                  {selectedServices.map((srv) => (
                    <li
                      key={srv.id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#1B1917]">{srv.name}</p>
                        <p className="text-xs text-[#5C554E]">
                          {srv.category} · {srv.priceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeServiceFromBooking(srv.id)}
                        aria-label={`Remove ${srv.name}`}
                        className="rounded-full p-2 text-[#5C554E] hover:bg-[#F2EAE0] hover:text-[#B82030]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {availableToAdd.length > 0 && (
                <div className="mt-5 border-t border-[#E2D6C5] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
                    Quick Add Services
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {availableToAdd.slice(0, 6).map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => addServiceToBooking(srv.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2D6C5] bg-white px-3 py-1.5 text-xs font-medium text-[#1B1917] hover:border-[#163A6B] hover:text-[#163A6B]"
                      >
                        <Plus className="h-3 w-3 text-[#B88B4A]" />
                        {srv.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Date, Time Slot & Stylist */}
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                2. Date, Time Slot &amp; Stylist
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="book-date"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Preferred Date
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="book-date"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                    />
                  </div>
                  {isMonday && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B82030]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Closed on Mondays. Please select Tue–Sun.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="book-stylist"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Stylist Preference
                  </label>
                  <select
                    id="book-stylist"
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm text-[#1B1917] outline-none focus:border-[#163A6B]"
                  >
                    <option value="Mrs. Nazma Yakub">Mrs. Nazma Yakub (Lead Specialist)</option>
                    <option value="Any Available Specialist">Any Available Specialist</option>
                    {teamMembers
                      .filter((m) => m.isPlaceholder)
                      .map((m) => (
                        <option key={m.id} value={m.role}>
                          {m.role}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]">
                  Time Slot (12:00 PM – 8:00 PM)
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-2 py-2.5 text-xs font-semibold tabular-nums transition ${
                        timeSlot === slot
                          ? 'border-[#163A6B] bg-[#163A6B] text-[#FAF6F0]'
                          : 'border-[#E2D6C5] bg-white text-[#1B1917] hover:border-[#B88B4A]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Client Details */}
            <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                3. Your Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Full Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Yasmin Sayyed"
                    className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm outline-none focus:border-[#163A6B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 98200 12345"
                    className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm outline-none focus:border-[#163A6B]"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label
                  htmlFor="cust-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="cust-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Skin sensitivity, bridal date, or special request..."
                  className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm outline-none focus:border-[#163A6B]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Booking Summary & Demo Online Payment */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[#B88B4A] bg-[#FAF6F0] p-6 shadow-md">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B88B4A]" />
                <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                  Booking Summary
                </h2>
              </div>

              <div className="mt-4 space-y-2.5 border-b border-[#E2D6C5] pb-4 text-sm">
                <div className="flex justify-between text-[#5C554E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#163A6B]" />
                    Date &amp; Time
                  </span>
                  <span className="font-semibold text-[#1B1917] tabular-nums">
                    {date} · {timeSlot}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C554E]">
                  <span>Stylist</span>
                  <span className="font-semibold text-[#1B1917]">{stylist}</span>
                </div>
                <div className="flex justify-between text-[#5C554E]">
                  <span>Known Estimate</span>
                  <span className="font-semibold text-[#163A6B] tabular-nums">
                    {knownSubtotal > 0
                      ? `₹${knownSubtotal.toLocaleString('en-IN')}`
                      : 'Confirmed at salon'}
                  </span>
                </div>
                {hasCustomPriceItems && (
                  <p className="text-[11px] text-[#5C554E]">
                    Includes services marked “Add price here” — final rate confirmed at{' '}
                    {salonInfo.name}.
                  </p>
                )}
              </div>

              {/* Clearly Labeled Demo Payment Step */}
              <div className="mt-5">
                <div className="flex items-start gap-2.5 rounded-xl border border-[#B88B4A] bg-[#F2EAE0] p-3 text-xs text-[#1B1917]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B82030]" />
                  <div>
                    <p className="font-bold text-[#163A6B]">
                      Demo payment, no real money is charged
                    </p>
                    <p className="mt-0.5 text-[#5C554E]">
                      Simulated checkout for demonstration only. Bookings appear in the
                      Owner Dashboard.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
                  4. Select Payment Method (Demo)
                </p>

                <div className="mt-2.5 space-y-2">
                  {[
                    'Google Pay (Demo)',
                    'Debit Card (Demo)',
                    'Pay at Parlour',
                  ].map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                        paymentMethod === method
                          ? 'border-[#163A6B] bg-[#E9EFF7] font-semibold text-[#163A6B]'
                          : 'border-[#E2D6C5] bg-white text-[#1B1917]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                          className="accent-[#163A6B]"
                        />
                        {method}
                      </span>
                      <CreditCard className="h-4 w-4 text-[#B88B4A]" />
                    </label>
                  ))}
                </div>

                {paymentMethod === 'Debit Card (Demo)' && (
                  <div className="mt-3 rounded-xl border border-[#E2D6C5] bg-white p-3 text-xs">
                    <label
                      htmlFor="demo-card-last4"
                      className="block font-medium text-[#5C554E]"
                    >
                      Demo Card Ending (No real card needed)
                    </label>
                    <input
                      id="demo-card-last4"
                      name="demoCardLast4"
                      type="text"
                      maxLength={4}
                      value={demoCardLast4}
                      onChange={(e) => setDemoCardLast4(e.target.value)}
                      className="mt-1 w-28 rounded-lg border border-[#E2D6C5] px-2.5 py-1.5 text-sm tabular-nums"
                    />
                  </div>
                )}
              </div>

              {errorMsg && (
                <p className="mt-4 rounded-xl bg-[#B82030]/10 px-3.5 py-2.5 text-xs font-semibold text-[#B82030]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#163A6B] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-md transition hover:bg-[#0E2546]"
              >
                {paymentMethod === 'Pay at Parlour'
                  ? 'Confirm Appointment'
                  : 'Complete Demo Payment & Book'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

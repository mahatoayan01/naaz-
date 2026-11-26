import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  CreditCard,
  IndianRupee,
  LogOut,
  RotateCcw,
  Users,
} from 'lucide-react';
import { ownerAuth, salonInfo } from '../data/siteData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_STYLES = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-300',
  Confirmed: 'bg-[#E9EFF7] text-[#163A6B] border-[#163A6B]/30',
  Completed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Cancelled: 'bg-rose-100 text-rose-900 border-rose-300',
};

export default function OwnerDashboardPage() {
  const {
    bookings,
    updateBookingStatus,
    resetDemoBookings,
    isOwnerLoggedIn,
    logoutOwner,
  } = useSalon();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    if (!isOwnerLoggedIn) {
      navigate('/owner-login', { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  const todayIso = new Date().toISOString().split('T')[0];

  const metrics = useMemo(() => {
    const todaysAppointments = bookings.filter((b) => b.date === todayIso).length;
    const confirmedRevenue = bookings
      .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
      .reduce((sum, b) => sum + (b.amount || 0), 0);
    const completedRevenue = bookings
      .filter((b) => b.status === 'Completed')
      .reduce((sum, b) => sum + (b.amount || 0), 0);
    const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
    return {
      todaysAppointments,
      confirmedRevenue,
      completedRevenue,
      pendingCount,
    };
  }, [bookings, todayIso]);

  const visibleBookings =
    statusFilter === 'All'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  if (!isOwnerLoggedIn) return null;

  return (
    <div className="pb-20 pt-10 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2D6C5] pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
              Owner Management Portal (Demo)
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-[#1B1917] sm:text-4xl">
              Welcome, {ownerAuth.displayName}
            </h1>
            <p className="mt-1 text-xs text-[#5C554E]">
              {salonInfo.name} · Changes save to browser localStorage
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={resetDemoBookings}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D6C5] bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#5C554E] hover:border-[#B88B4A] hover:text-[#163A6B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Data
            </button>
            <button
              type="button"
              onClick={() => {
                logoutOwner();
                navigate('/owner-login');
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#163A6B] px-4 py-2 text-xs font-semibold text-[#FAF6F0] hover:bg-[#0E2546]"
            >
              <LogOut className="h-3.5 w-3.5 text-[#D8B782]" />
              Sign Out
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
              <span>Today&apos;s Appointments</span>
              <CalendarCheck className="h-4 w-4 text-[#163A6B]" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold text-[#163A6B] tabular-nums">
              {metrics.todaysAppointments}
            </p>
            <p className="mt-1 text-xs text-[#5C554E]">Scheduled for {todayIso}</p>
          </div>

          <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
              <span>Booked Demo Revenue</span>
              <IndianRupee className="h-4 w-4 text-[#B88B4A]" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold text-[#1B1917] tabular-nums">
              ₹{metrics.confirmedRevenue.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-[#5C554E]">Confirmed + Completed</p>
          </div>

          <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
              <span>Completed Revenue</span>
              <CreditCard className="h-4 w-4 text-[#163A6B]" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold text-[#163A6B] tabular-nums">
              ₹{metrics.completedRevenue.toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-xs text-[#5C554E]">From completed visits</p>
          </div>

          <div className="rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554E]">
              <span>All Online Bookings</span>
              <Users className="h-4 w-4 text-[#B88B4A]" />
            </div>
            <p className="mt-3 font-display text-4xl font-semibold text-[#1B1917] tabular-nums">
              {bookings.length}
            </p>
            <p className="mt-1 text-xs text-[#5C554E]">
              {metrics.pendingCount} pending confirmation
            </p>
          </div>
        </div>

        {/* All Online Bookings & Status Management */}
        <section className="mt-10 rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
              Online Bookings
            </h2>
            <div className="flex flex-wrap gap-2">
              {['All', ...STATUS_OPTIONS].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    statusFilter === status
                      ? 'bg-[#163A6B] text-[#FAF6F0]'
                      : 'border border-[#E2D6C5] bg-white text-[#5C554E] hover:border-[#B88B4A]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2D6C5] text-xs uppercase tracking-[0.12em] text-[#5C554E]">
                  <th className="pb-3 pr-4">Booking</th>
                  <th className="pb-3 pr-4">Client</th>
                  <th className="pb-3 pr-4">Services</th>
                  <th className="pb-3 pr-4">Schedule</th>
                  <th className="pb-3 pr-4">Estimate</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2D6C5]">
                {visibleBookings.map((booking) => (
                  <tr key={booking.id} className="align-top">
                    <td className="py-4 pr-4 font-semibold text-[#163A6B] tabular-nums">
                      {booking.id}
                    </td>
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-[#1B1917]">{booking.customerName}</p>
                      <p className="text-xs text-[#5C554E] tabular-nums">
                        {booking.customerPhone}
                      </p>
                    </td>
                    <td className="py-4 pr-4">
                      <p className="text-[#1B1917]">{booking.serviceNames.join(', ')}</p>
                      <p className="text-xs text-[#5C554E]">Stylist: {booking.stylist}</p>
                    </td>
                    <td className="py-4 pr-4 tabular-nums">
                      <p className="font-medium text-[#1B1917]">{booking.date}</p>
                      <p className="text-xs text-[#5C554E]">{booking.timeSlot}</p>
                    </td>
                    <td className="py-4 pr-4 text-xs font-medium text-[#1B1917]">
                      {booking.amountLabel}
                    </td>
                    <td className="py-4">
                      <select
                        aria-label={`Change status for ${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          updateBookingStatus(booking.id, e.target.value)
                        }
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none ${
                          STATUS_STYLES[booking.status] || ''
                        }`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Payment History */}
        <section className="mt-8 rounded-2xl border border-[#E2D6C5] bg-[#F2EAE0]/65 p-6">
          <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
            Demo Payment History
          </h2>
          <p className="mt-1 text-xs text-[#5C554E]">
            Demo transaction log reflecting simulated online payments and pay-at-parlour bookings.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookings.map((b) => (
              <div
                key={`pay-${b.id}`}
                className="rounded-xl border border-[#E2D6C5] bg-[#FAF6F0] p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#163A6B] tabular-nums">{b.id}</span>
                  <span className="rounded-full bg-[#F2EAE0] px-2.5 py-0.5 font-medium text-[#5C554E]">
                    {b.paymentStatus}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#1B1917]">
                  {b.customerName}
                </p>
                <p className="text-xs text-[#5C554E]">{b.paymentMethod}</p>
                <p className="mt-2 text-sm font-semibold text-[#163A6B] tabular-nums">
                  {b.amountLabel}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

import { createContext, useContext, useEffect, useState } from 'react';
import { ownerAuth, sampleBookings, services } from '../data/siteData';

const SalonContext = createContext(null);

const BOOKINGS_KEY = 'naaz_demo_bookings_v1';
const CART_KEY = 'naaz_booking_cart_v1';
const OWNER_SESSION_KEY = 'naaz_owner_logged_in_v1';

export function SalonProvider({ children }) {
  const [selectedServiceIds, setSelectedServiceIds] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : ['korean-rice-facial'];
    } catch {
      return ['korean-rice-facial'];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return sampleBookings;
    } catch {
      return sampleBookings;
    }
  });

  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    try {
      return localStorage.getItem(OWNER_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(selectedServiceIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServiceIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const addServiceToBooking = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
  };

  const removeServiceFromBooking = (serviceId) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const toggleServiceInBooking = (serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const clearBookingCart = () => setSelectedServiceIds([]);

  const selectedServices = services.filter((s) =>
    selectedServiceIds.includes(s.id)
  );

  const createBooking = (bookingInput) => {
    const newId = `NB-${Math.floor(1050 + Math.random() * 8900)}`;
    const newBooking = {
      id: newId,
      ...bookingInput,
      status: bookingInput.paymentMethod === 'Pay at Parlour' ? 'Pending' : 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    clearBookingCart();
    return newBooking;
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: nextStatus,
              paymentStatus:
                nextStatus === 'Cancelled' ? 'Cancelled' : b.paymentStatus,
            }
          : b
      )
    );
  };

  const resetDemoBookings = () => {
    setBookings(sampleBookings);
  };

  const loginOwner = (username, password) => {
    const valid =
      username.trim().toLowerCase() === ownerAuth.username.toLowerCase() &&
      password === ownerAuth.password;
    if (valid) {
      setIsOwnerLoggedIn(true);
      try {
        localStorage.setItem(OWNER_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    }
    return valid;
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    try {
      localStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServiceIds,
        selectedServices,
        addServiceToBooking,
        removeServiceFromBooking,
        toggleServiceInBooking,
        clearBookingCart,
        bookings,
        createBooking,
        updateBookingStatus,
        resetDemoBookings,
        isOwnerLoggedIn,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error('useSalon must be used inside SalonProvider');
  return ctx;
}

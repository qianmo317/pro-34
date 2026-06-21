import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Booking, BookingStatus, CreateBookingDto } from '@/types';
import { generateId, generateBookingNo, calculateNights } from '@/utils/formatters';
import { ROOM_TYPE_PRICES, ROOM_TYPE_LABELS } from '@/utils/constants';
import { generateBookings } from '@/utils/mock/data';
import { useRoomsStore } from './roomsStore';
import { format } from 'date-fns';

interface BookingsState {
  bookings: Booking[];
  selectedBooking: Booking | null;
  setSelectedBooking: (booking: Booking | null) => void;
  createBooking: (data: CreateBookingDto) => Booking;
  updateBooking: (id: string, data: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  confirmBooking: (id: string) => void;
  checkInBooking: (id: string) => void;
  checkOutBooking: (id: string) => void;
  getBookingsByStatus: (status?: BookingStatus) => Booking[];
  getBookingById: (id: string) => Booking | undefined;
  searchBookings: (query: string) => Booking[];
}

const rooms = useRoomsStore.getState().rooms;
const initialBookings = generateBookings(rooms);

export const useBookingsStore = create<BookingsState>()(
  persist(
    (set, get) => ({
  bookings: initialBookings,
  selectedBooking: null,
  setSelectedBooking: (booking) => set({ selectedBooking: booking }),
  createBooking: (data) => {
    const nights = calculateNights(data.checkInDate, data.checkOutDate);
    const totalPrice = ROOM_TYPE_PRICES[data.roomType] * nights;
    const booking: Booking = {
      id: generateId(),
      bookingNo: generateBookingNo(),
      guestId: generateId(),
      guestInfo: {
        id: generateId(),
        ...data.guestInfo,
      },
      roomType: data.roomType,
      roomTypeName: ROOM_TYPE_LABELS[data.roomType],
      checkInDate: data.checkInDate,
      checkOutDate: data.checkOutDate,
      nights,
      totalPrice,
      status: 'confirmed',
      deposit: data.deposit || Math.floor(totalPrice * 0.3),
      specialRequests: data.specialRequests,
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
      updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    };
    set((state) => ({ bookings: [booking, ...state.bookings] }));
    return booking;
  },
  updateBooking: (id, data) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, ...data, updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") } : b
      ),
    })),
  cancelBooking: (id) => {
    const booking = get().getBookingById(id);
    if (booking && booking.roomId) {
      useRoomsStore.getState().updateRoomStatus(booking.roomId, 'vacant');
    }
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: 'cancelled', updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") } : b
      ),
    }));
  },
  confirmBooking: (id) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: 'confirmed', updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") } : b
      ),
    })),
  checkInBooking: (id) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: 'checked-in', updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") } : b
      ),
    })),
  checkOutBooking: (id) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: 'checked-out', updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") } : b
      ),
    })),
  getBookingsByStatus: (status) => {
    if (!status) return get().bookings;
    return get().bookings.filter((b) => b.status === status);
  },
  getBookingById: (id) => get().bookings.find((b) => b.id === id),
  searchBookings: (query) => {
    const q = query.toLowerCase();
    return get().bookings.filter(
      (b) =>
        b.bookingNo.toLowerCase().includes(q) ||
        b.guestInfo.name.toLowerCase().includes(q) ||
        b.guestInfo.phone.includes(q)
    );
  },
}),
    {
      name: 'royal-palace-bookings',
    }
  )
);

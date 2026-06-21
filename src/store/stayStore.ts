import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StayRecord, CheckInDto, CheckOutResult, ChargeItem } from '@/types';
import { generateId } from '@/utils/formatters';
import { generateStays } from '@/utils/mock/data';
import { useRoomsStore } from './roomsStore';
import { useBookingsStore } from './bookingsStore';
import { differenceInDays, format } from 'date-fns';

interface StayState {
  stays: StayRecord[];
  checkIn: (data: CheckInDto) => StayRecord;
  checkOut: (stayId: string, paymentMethod: string) => CheckOutResult;
  addCharge: (stayId: string, item: Omit<ChargeItem, 'id' | 'time'>) => void;
  getActiveStayByRoom: (roomId: string) => StayRecord | undefined;
  getStayById: (id: string) => StayRecord | undefined;
  getAllActiveStays: () => StayRecord[];
}

const rooms = useRoomsStore.getState().rooms;
const bookings = useBookingsStore.getState().bookings;
const initialStays = generateStays(rooms, bookings);

export const useStayStore = create<StayState>()(
  persist(
    (set, get) => ({
  stays: initialStays,
  checkIn: (data) => {
    const room = useRoomsStore.getState().getRoomById(data.roomId);
    if (!room) throw new Error('房间不存在');

    const guestInfo = {
      id: generateId(),
      ...data.guestInfo,
    };

    const stay: StayRecord = {
      id: generateId(),
      bookingId: data.bookingId,
      roomId: data.roomId,
      roomNumber: room.roomNumber,
      guestInfo,
      checkInTime: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
      expectedCheckOutTime: format(new Date(data.expectedCheckOutDate), "yyyy-MM-dd'T'12:00:00"),
      deposit: data.deposit,
      extraCharges: [],
      totalAmount: 0,
      status: 'active',
    };

    useRoomsStore.getState().updateRoomStatus(data.roomId, 'occupied');
    useRoomsStore.getState().updateRoomGuest(data.roomId, guestInfo);

    if (data.bookingId) {
      useBookingsStore.getState().checkInBooking(data.bookingId);
    }

    set((state) => ({ stays: [stay, ...state.stays] }));
    return stay;
  },
  checkOut: (stayId, paymentMethod) => {
    const stay = get().getStayById(stayId);
    if (!stay) throw new Error('入住记录不存在');

    const room = useRoomsStore.getState().getRoomById(stay.roomId);
    if (!room) throw new Error('房间不存在');

    const checkOutTime = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
    const nights = Math.max(1, differenceInDays(new Date(checkOutTime), new Date(stay.checkInTime)));
    const roomCharge = nights * room.pricePerNight;
    const extraTotal = stay.extraCharges.reduce((sum, c) => sum + c.amount * c.quantity, 0);
    const totalAmount = Math.max(0, roomCharge + extraTotal - stay.deposit);

    useRoomsStore.getState().updateRoomStatus(stay.roomId, 'cleaning');
    useRoomsStore.getState().updateRoomGuest(stay.roomId, undefined);

    if (stay.bookingId) {
      useBookingsStore.getState().checkOutBooking(stay.bookingId);
    }

    set((state) => ({
      stays: state.stays.map((s) =>
        s.id === stayId
          ? { ...s, status: 'checked-out', actualCheckOutTime: checkOutTime, totalAmount: roomCharge + extraTotal }
          : s
      ),
    }));

    return {
      stayId,
      totalAmount,
      paymentMethod,
      checkOutTime,
    };
  },
  addCharge: (stayId, item) => {
    const chargeItem: ChargeItem = {
      ...item,
      id: generateId(),
      time: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    };
    set((state) => ({
      stays: state.stays.map((s) =>
        s.id === stayId
          ? {
              ...s,
              extraCharges: [...s.extraCharges, chargeItem],
              totalAmount: s.totalAmount + chargeItem.amount * chargeItem.quantity,
            }
          : s
      ),
    }));
  },
  getActiveStayByRoom: (roomId) =>
    get().stays.find((s) => s.roomId === roomId && s.status === 'active'),
  getStayById: (id) => get().stays.find((s) => s.id === id),
  getAllActiveStays: () => get().stays.filter((s) => s.status === 'active'),
}),
    {
      name: 'royal-palace-stays',
    }
  )
);

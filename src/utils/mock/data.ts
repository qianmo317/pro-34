import { Room, Booking, GuestInfo, StayRecord, RoomStatus, RoomType, ChargeItem } from '@/types';
import {
  FLOORS,
  ROOMS_PER_FLOOR,
  ROOM_TYPE_LABELS,
  ROOM_TYPE_PRICES,
  ROOM_TYPE_CAPACITY,
  ROOM_TYPE_AREA,
} from '../constants';
import { generateId, generateBookingNo } from '../formatters';
import { addDays, format } from 'date-fns';

const FIRST_NAMES = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡'];
const LAST_NAMES = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '军', '洋', '勇', '艳', '杰', '娟', '涛', '明', '超', '秀英', '霞', '平'];

const randomName = (): string => {
  const first = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const last = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return first + last;
};

const randomPhone = (): string => {
  const prefixes = ['138', '139', '158', '159', '186', '187', '188', '189', '136', '137'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = Math.floor(10000000 + Math.random() * 90000000).toString();
  return prefix + suffix;
};

const randomIdCard = (): string => {
  const region = ['110101', '310101', '440101', '320101', '510101'][Math.floor(Math.random() * 5)];
  const year = 1970 + Math.floor(Math.random() * 40);
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  const last = String(Math.floor(Math.random() * 10));
  return region + year + month + day + seq + last;
};

const createGuest = (): GuestInfo => ({
  id: generateId(),
  name: randomName(),
  idCard: randomIdCard(),
  phone: randomPhone(),
  email: '',
  nationality: '中国',
});

const getRandomRoomType = (roomIndex: number): RoomType => {
  if (roomIndex === 0 || roomIndex === 11) return 'presidential';
  if (roomIndex >= 8 && roomIndex <= 10) return 'suite';
  if (roomIndex >= 4 && roomIndex <= 7) return 'deluxe';
  return 'standard';
};

const getRandomStatus = (floor: number, roomIndex: number): RoomStatus => {
  const seed = (floor * 13 + roomIndex * 7) % 100;
  if (seed < 40) return 'vacant';
  if (seed < 75) return 'occupied';
  if (seed < 90) return 'reserved';
  if (seed < 95) return 'cleaning';
  return 'maintenance';
};

export const generateRooms = (): Room[] => {
  const rooms: Room[] = [];
  for (const floor of FLOORS) {
    for (let i = 0; i < ROOMS_PER_FLOOR; i++) {
      const type = getRandomRoomType(i);
      const status = getRandomStatus(floor, i);
      const room: Room = {
        id: `room-${floor}-${i + 1}`,
        roomNumber: `${floor}${String(i + 1).padStart(2, '0')}`,
        floor,
        type,
        typeName: ROOM_TYPE_LABELS[type],
        status,
        pricePerNight: ROOM_TYPE_PRICES[type],
        capacity: ROOM_TYPE_CAPACITY[type],
        area: ROOM_TYPE_AREA[type],
        currentGuest: status === 'occupied' ? createGuest() : undefined,
        description: `${ROOM_TYPE_LABELS[type]}，${ROOM_TYPE_AREA[type]}㎡，可容纳${ROOM_TYPE_CAPACITY[type]}人`,
      };
      rooms.push(room);
    }
  }
  return rooms;
};

export const generateBookings = (rooms: Room[]): Booking[] => {
  const bookings: Booking[] = [];
  const statuses: Array<'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled'> = [
    'confirmed',
    'confirmed',
    'pending',
    'checked-in',
    'checked-out',
    'cancelled',
  ];

  const occupiedOrReservedRooms = rooms.filter((r) => r.status === 'occupied' || r.status === 'reserved');

  for (let i = 0; i < 20; i++) {
    const guest = createGuest();
    const room = occupiedOrReservedRooms[i % occupiedOrReservedRooms.length];
    const checkInOffset = Math.floor(Math.random() * 10) - 2;
    const nights = 1 + Math.floor(Math.random() * 5);
    const checkInDate = format(addDays(new Date(), checkInOffset), 'yyyy-MM-dd');
    const checkOutDate = format(addDays(new Date(), checkInOffset + nights), 'yyyy-MM-dd');
    const status = statuses[i % statuses.length];

    const booking: Booking = {
      id: generateId(),
      bookingNo: generateBookingNo(),
      guestId: guest.id,
      guestInfo: guest,
      roomId: room?.id,
      roomType: room?.type || 'deluxe',
      roomTypeName: room?.typeName || ROOM_TYPE_LABELS.deluxe,
      checkInDate,
      checkOutDate,
      nights,
      totalPrice: (room?.pricePerNight || 1688) * nights,
      status,
      deposit: Math.floor((room?.pricePerNight || 1688) * 0.5),
      specialRequests: i % 3 === 0 ? '需要高楼层房间' : i % 3 === 1 ? '需要无烟房' : '',
      createdAt: format(addDays(new Date(), checkInOffset - 3), "yyyy-MM-dd'T'HH:mm:ss"),
      updatedAt: format(addDays(new Date(), checkInOffset - 1), "yyyy-MM-dd'T'HH:mm:ss"),
    };
    bookings.push(booking);
  }
  return bookings;
};

export const generateStays = (rooms: Room[], bookings: Booking[]): StayRecord[] => {
  const stays: StayRecord[] = [];
  const occupiedRooms = rooms.filter((r) => r.status === 'occupied');
  const checkedInBookings = bookings.filter((b) => b.status === 'checked-in');

  occupiedRooms.forEach((room, index) => {
    const booking = checkedInBookings[index % Math.max(1, checkedInBookings.length)];
    const extraCharges: ChargeItem[] = [];

    if (Math.random() > 0.5) {
      extraCharges.push({
        id: generateId(),
        name: '迷你吧消费',
        amount: 188,
        quantity: 1,
        time: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
      });
    }
    if (Math.random() > 0.7) {
      extraCharges.push({
        id: generateId(),
        name: 'SPA 服务',
        amount: 888,
        quantity: 1,
        time: format(addDays(new Date(), -1), "yyyy-MM-dd'T'HH:mm:ss"),
      });
    }

    const totalExtra = extraCharges.reduce((sum, c) => sum + c.amount * c.quantity, 0);

    const stay: StayRecord = {
      id: generateId(),
      bookingId: booking?.id,
      roomId: room.id,
      roomNumber: room.roomNumber,
      guestInfo: room.currentGuest || booking?.guestInfo || createGuest(),
      checkInTime: format(addDays(new Date(), -1 - Math.floor(Math.random() * 3)), "yyyy-MM-dd'T'HH:mm:ss"),
      expectedCheckOutTime: format(addDays(new Date(), 1 + Math.floor(Math.random() * 3)), "yyyy-MM-dd'T'12:00:00"),
      deposit: Math.floor(room.pricePerNight * 0.5),
      extraCharges,
      totalAmount: room.pricePerNight * (booking?.nights || 2) + totalExtra,
      status: 'active',
    };
    stays.push(stay);
  });

  return stays;
};

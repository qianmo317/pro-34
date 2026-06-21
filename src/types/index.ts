export type UserRole = 'admin' | 'reception' | 'manager';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export type RoomStatus = 'vacant' | 'occupied' | 'reserved' | 'maintenance' | 'cleaning';

export type RoomType = 'standard' | 'deluxe' | 'suite' | 'presidential';

export interface GuestInfo {
  id: string;
  name: string;
  idCard: string;
  phone: string;
  email?: string;
  nationality?: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  type: RoomType;
  typeName: string;
  status: RoomStatus;
  pricePerNight: number;
  capacity: number;
  area: number;
  description?: string;
  currentGuest?: GuestInfo;
}

export type BookingStatus = 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';

export interface Booking {
  id: string;
  bookingNo: string;
  guestId: string;
  guestInfo: GuestInfo;
  roomId?: string;
  roomType: RoomType;
  roomTypeName: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  totalPrice: number;
  status: BookingStatus;
  paymentMethod?: string;
  deposit?: number;
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChargeItem {
  id: string;
  name: string;
  amount: number;
  quantity: number;
  time: string;
  remark?: string;
}

export interface StayRecord {
  id: string;
  bookingId?: string;
  roomId: string;
  roomNumber: string;
  guestInfo: GuestInfo;
  checkInTime: string;
  expectedCheckOutTime: string;
  actualCheckOutTime?: string;
  deposit: number;
  extraCharges: ChargeItem[];
  totalAmount: number;
  status: 'active' | 'checked-out';
}

export interface FloorStats {
  floor: number;
  total: number;
  vacant: number;
  occupied: number;
  reserved: number;
  maintenance: number;
  cleaning: number;
}

export interface CreateBookingDto {
  guestInfo: Omit<GuestInfo, 'id'>;
  roomType: RoomType;
  checkInDate: string;
  checkOutDate: string;
  deposit?: number;
  specialRequests?: string;
}

export interface CheckInDto {
  roomId: string;
  guestInfo: Omit<GuestInfo, 'id'>;
  bookingId?: string;
  expectedCheckOutDate: string;
  deposit: number;
}

export interface CheckOutResult {
  stayId: string;
  totalAmount: number;
  paymentMethod: string;
  checkOutTime: string;
}

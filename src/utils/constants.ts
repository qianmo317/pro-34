import { RoomStatus, RoomType, BookingStatus } from '@/types';

export const ROOM_STATUS_LABELS: Record<RoomStatus, string> = {
  vacant: '空闲',
  occupied: '入住中',
  reserved: '已预订',
  maintenance: '维修中',
  cleaning: '清洁中',
};

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  standard: '标准间',
  deluxe: '豪华间',
  suite: '套房',
  presidential: '总统套房',
};

export const ROOM_TYPE_PRICES: Record<RoomType, number> = {
  standard: 888,
  deluxe: 1688,
  suite: 3688,
  presidential: 9999,
};

export const ROOM_TYPE_CAPACITY: Record<RoomType, number> = {
  standard: 2,
  deluxe: 2,
  suite: 4,
  presidential: 6,
};

export const ROOM_TYPE_AREA: Record<RoomType, number> = {
  standard: 35,
  deluxe: 55,
  suite: 90,
  presidential: 200,
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: '待确认',
  confirmed: '已确认',
  'checked-in': '已入住',
  'checked-out': '已退房',
  cancelled: '已取消',
};

export const FLOORS = [1, 2, 3, 4, 5];

export const ROOMS_PER_FLOOR = 12;

export const DEMO_USERS = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    name: '张经理',
    role: 'admin' as const,
  },
  {
    id: '2',
    username: 'reception',
    password: 'recept123',
    name: '李前台',
    role: 'reception' as const,
  },
  {
    id: '3',
    username: 'manager',
    password: 'manager123',
    name: '王总监',
    role: 'manager' as const,
  },
];

export const PAYMENT_METHODS = [
  { value: 'cash', label: '现金' },
  { value: 'wechat', label: '微信支付' },
  { value: 'alipay', label: '支付宝' },
  { value: 'card', label: '银行卡' },
  { value: 'unionpay', label: '银联' },
];

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Room, RoomStatus, FloorStats } from '@/types';
import { FLOORS } from '@/utils/constants';
import { generateRooms } from '@/utils/mock/data';

interface RoomsState {
  rooms: Room[];
  selectedFloor: number;
  setSelectedFloor: (floor: number) => void;
  updateRoomStatus: (roomId: string, status: RoomStatus) => void;
  updateRoomGuest: (roomId: string, guest: Room['currentGuest']) => void;
  getRoomsByFloor: (floor: number) => Room[];
  getFloorStats: () => FloorStats[];
  getRoomById: (id: string) => Room | undefined;
}

const initialRooms = generateRooms();

export const useRoomsStore = create<RoomsState>()(
  persist(
    (set, get) => ({
  rooms: initialRooms,
  selectedFloor: 1,
  setSelectedFloor: (floor) => set({ selectedFloor: floor }),
  updateRoomStatus: (roomId, status) =>
    set((state) => ({
      rooms: state.rooms.map((r) =>
        r.id === roomId ? { ...r, status } : r
      ),
    })),
  updateRoomGuest: (roomId, guest) =>
    set((state) => ({
      rooms: state.rooms.map((r) =>
        r.id === roomId ? { ...r, currentGuest: guest } : r
      ),
    })),
  getRoomsByFloor: (floor) => get().rooms.filter((r) => r.floor === floor),
  getFloorStats: () => {
    const rooms = get().rooms;
    return FLOORS.map((floor) => {
      const floorRooms = rooms.filter((r) => r.floor === floor);
      return {
        floor,
        total: floorRooms.length,
        vacant: floorRooms.filter((r) => r.status === 'vacant').length,
        occupied: floorRooms.filter((r) => r.status === 'occupied').length,
        reserved: floorRooms.filter((r) => r.status === 'reserved').length,
        maintenance: floorRooms.filter((r) => r.status === 'maintenance').length,
        cleaning: floorRooms.filter((r) => r.status === 'cleaning').length,
      };
    });
  },
  getRoomById: (id) => get().rooms.find((r) => r.id === id),
}),
    {
      name: 'royal-palace-rooms',
    }
  )
);

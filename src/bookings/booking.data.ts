export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Jaidee', date: '2026-12-08', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Suda Rakthai', date: '2026-12-08', startHour: 10, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'Nattapong Chai', date: '2026-12-08', startHour: 13, hours: 3 },
  { id: 4, room: 'R402', bookedBy: 'Ploypailin S.', date: '2026-12-09', startHour: 8, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'Kittipong Dev', date: '2026-12-09', startHour: 11, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Waraporn K.', date: '2026-12-09', startHour: 14, hours: 4 },
  { id: 7, room: 'R401', bookedBy: 'Somchai Jaidee', date: '2026-12-10', startHour: 9, hours: 1 },
  { id: 8, room: 'R402', bookedBy: 'Anan Wong', date: '2026-12-10', startHour: 15, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Chatchai M.', date: '2026-12-11', startHour: 10, hours: 3 },
  { id: 10, room: 'R302', bookedBy: 'Pimchanok L.', date: '2026-12-11', startHour: 16, hours: 2 },
];

import { z } from 'zod';
import { queryInt } from '../../common/pipes/zod-validation.pipe.js';
import { BOOKING_ROOMS } from '../booking.data.js';

export function isValidCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

const calendarDateSchema = z.string().refine(isValidCalendarDate, {
  message: 'date ต้องเป็นวันที่ที่มีอยู่จริงในรูปแบบ YYYY-MM-DD',
});

export const bookingBaseSchema = z.object({
  room: z.enum(BOOKING_ROOMS),
  bookedBy: z.string().trim().min(1).max(80),
  date: calendarDateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const createBookingSchema = bookingBaseSchema
  .strict()
  .refine((data) => data.startHour + data.hours <= 20, {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  });

export type CreateBookingDto = z.infer<typeof createBookingSchema>;

export const updateBookingSchema = bookingBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลอย่างน้อย 1 เขตข้อมูลสำหรับแก้ไข',
  })
  .refine(
    (data) =>
      !(
        data.startHour !== undefined &&
        data.hours !== undefined &&
        data.startHour + data.hours > 20
      ),
    {
      message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
      path: ['hours'],
    },
  );

export type UpdateBookingDto = z.infer<typeof updateBookingSchema>;

export const bookingQuerySchema = z.object({
  room: z.enum(BOOKING_ROOMS).optional(),
  date: calendarDateSchema.optional(),
  page: queryInt(1).default(1),
  limit: queryInt(1, 50).default(10),
});

export type BookingQueryDto = z.infer<typeof bookingQuerySchema>;

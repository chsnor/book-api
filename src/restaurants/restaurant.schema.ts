import { z } from 'zod';

export const QueryRestaurantsSchema = z.object({
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
  province: z.string().trim().min(1, 'province ต้องไม่เป็นข้อความว่าง').optional(),
  foodType: z.string().trim().min(1, 'foodType ต้องไม่เป็นข้อความว่าง').optional(),

});

export type QueryRestaurantsDto = z.infer<typeof QueryRestaurantsSchema>;

export const RestaurantIdSchema = z.object({
  id: z.coerce
    .number()
    .int('id ต้องเป็นจำนวนเต็ม')
    .min(1, 'id ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป'),
});

export type RestaurantIdDto = z.infer<typeof RestaurantIdSchema>;
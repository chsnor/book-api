import { z } from 'zod';
import { queryInt } from '../../common/pipes/zod-validation.pipe.js';
import { MENU_CATEGORIES } from '../menu.data.js';

export const menuBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: z.enum(MENU_CATEGORIES),
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
  sku: z.string().trim().min(1).max(20).optional(),
});

export const createMenuSchema = menuBaseSchema
  .strict()
  .refine(
    (data) =>
      !(
        (data.category === 'drink' || data.category === 'dessert') &&
        data.spicyLevel !== 0
      ),
    {
      message:
        "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
      path: ['spicyLevel'],
    },
  );

export type CreateMenuDto = z.infer<typeof createMenuSchema>;

export const updateMenuSchema = menuBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลอย่างน้อย 1 เขตข้อมูลสำหรับแก้ไข',
  })
  .refine(
    (data) =>
      !(
        (data.category === 'drink' || data.category === 'dessert') &&
        data.spicyLevel !== undefined &&
        data.spicyLevel !== 0
      ),
    {
      message:
        "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
      path: ['spicyLevel'],
    },
  );

export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;

export const menuQuerySchema = z.object({
  shop: z.string().trim().min(1).optional(),
  category: z.enum(MENU_CATEGORIES).optional(),
  maxPrice: queryInt(0).optional(),
  page: queryInt(1).default(1),
  limit: queryInt(1, 50).default(10),
});

export type MenuQueryDto = z.infer<typeof menuQuerySchema>;

import { z } from 'zod';
import { queryInt } from '../../common/pipes/zod-validation.pipe.js';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from '../equipment.data.js';

export const equipmentBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  type: z.enum(EQUIPMENT_TYPES),
  status: z.enum(EQUIPMENT_STATUSES),
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const createEquipmentSchema = equipmentBaseSchema
  .strict()
  .refine(
    (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
    {
      message: "หาก status เป็น 'repair' ค่า pricePerDay ต้องเป็น 0 เท่านั้น",
      path: ['pricePerDay'],
    },
  );

export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;

export const updateEquipmentSchema = equipmentBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลอย่างน้อย 1 เขตข้อมูลสำหรับแก้ไข',
  })
  .refine(
    (data) =>
      !(
        data.status === 'repair' &&
        data.pricePerDay !== undefined &&
        data.pricePerDay !== 0
      ),
    {
      message: "หาก status เป็น 'repair' ค่า pricePerDay ต้องเป็น 0 เท่านั้น",
      path: ['pricePerDay'],
    },
  );

export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;

export const equipmentQuerySchema = z.object({
  type: z.enum(EQUIPMENT_TYPES).optional(),
  status: z.enum(EQUIPMENT_STATUSES).optional(),
  page: queryInt(1).default(1),
  limit: queryInt(1, 50).default(10),
});

export type EquipmentQueryDto = z.infer<typeof equipmentQuerySchema>;

import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { z, type ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe<T = unknown> implements PipeTransform {
  constructor(private readonly schema: ZodType<T>) {}

  transform(value: unknown, _metadata: ArgumentMetadata): T {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.length > 0 ? issue.path.join('.') : 'body',
          message: issue.message,
        })),
      });
    }
    return result.data;
  }
}

export const searchQuerySchema = z.object({
  q: z
    .string({ message: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export function queryInt(minVal: number, maxVal?: number) {
  const numSchema =
    maxVal !== undefined
      ? z.number().int().min(minVal).max(maxVal)
      : z.number().int().min(minVal);

  return z.preprocess(
    (val) =>
      typeof val === 'string' && val.trim() === '' ? Number.NaN : val,
    z.coerce.number().pipe(numSchema),
  );
}

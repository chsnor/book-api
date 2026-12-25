import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { QueryRestaurantsDto } from './restaurant.schema.js';

@Injectable()
export class RestaurantsService {
  
  constructor(private readonly prisma: PrismaService) {}

    async findAll({ page, limit, province, foodType }: QueryRestaurantsDto) {
    const where = {
      ...(province ? { district: { province: { name: province } } } : {}),
      ...(foodType ? { foodTypes: { some: { foodType: { name: foodType } } } } : {}),
    };
 
    const total = await this.prisma.restaurant.count({ where });
    const totalPages = Math.ceil(total / limit);
    const data = page > totalPages ? [] : await this.prisma.restaurant.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: 'asc' },
      select: {
        id: true,
        nameTh: true,
        nameEn: true,
        district: { select: { name: true, province: { select: { name: true } } } },
        foodTypes: { select: { foodType: { select: { name: true } } } },
        _count: { select: { michelinAwards: true } },
      },
    });
 
    return {
      data: data.map((r) => ({
        id: r.id,
        nameTh: r.nameTh,
        nameEn: r.nameEn,
        district: r.district.name,
        province: r.district.province.name,
        foodTypes: r.foodTypes.map((f) => f.foodType.name),
        michelinCount: r._count.michelinAwards,
      })),
      meta: { page, limit, total, totalPages },
    };
  }

  async findOne(id: number) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        district: {
          select: {
            name: true,
            province: {
              select: { name: true, region: { select: { name: true } } },
            },
          },
        },
      },
    });
    if (!restaurant) throw new NotFoundException(`ไม่พบร้านอาหารรหัส ${id}`);

    const { district, ...rest } = restaurant;
    return {
      ...rest,
      district: district.name,
      province: district.province.name,
      region: district.province.region.name,
    };
  }
  private toResponse(restaurant: any) {
    const { district, ...rest } = restaurant;
    return {
      ...rest,
      district: district.name,
      province: district.province.name,
      region: district.province.region.name,
    };
}
    private toHttpError(error: any, id?: number) {
          if (error.code === 'P2003') {
      return new ConflictException({
        statusCode: 409,
        message: 'ลบไม่ได้เพราะมีข้อมูลอื่นอ้างถึงอยู่',
        errors: [{ field: 'id', message: 'ยังมีข้อมูลในตารางอื่นอ้างถึงแถวนี้' }],
      });
    }
  }
}
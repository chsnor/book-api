import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  searchQuerySchema,
  ZodValidationPipe,
} from '../common/pipes/zod-validation.pipe.js';
import { MenusService } from './menus.service.js';
import {
  createMenuSchema,
  menuQuerySchema,
  updateMenuSchema,
  type CreateMenuDto,
  type MenuQueryDto,
  type UpdateMenuDto,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(menuQuerySchema)) query: MenuQueryDto) {
    return this.menusService.findAll(
      query.shop,
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(searchQuerySchema)) query: { q: string },
  ) {
    return { data: await this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(createMenuSchema)) dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.menusService.remove(id);
  }
}

import { Controller, Get, Param, Query } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { RestaurantsService } from './restaurants.service.js';
import {
  QueryRestaurantsSchema,
  type QueryRestaurantsDto,
  type RestaurantIdDto,
  RestaurantIdSchema,
} from './restaurant.schema.js';

@Controller({ path: 'restaurants', version: '1' })
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryRestaurantsSchema))
    query: QueryRestaurantsDto,
  ) {
    return this.restaurantsService.findAll(query);
  }
 @Get(':id')
  findOne(@Param(new ZodValidationPipe(RestaurantIdSchema)) { id }: RestaurantIdDto) {
    return this.restaurantsService.findOne(id);
  }
}

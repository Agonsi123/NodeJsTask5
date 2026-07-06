import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Put } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.productsService.findAll(Number(page), Number(limit));
  }

  @Get(':product_id')
  findOne(@Param('product_id') product_id: number) {
    return this.productsService.findOne(product_id);
  }

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Put(':product_id')
  update(@Param('product_id') product_id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(product_id, updateProductDto);
  }

  @Delete(':product_id')
  remove(@Param('product_id') product_id: number) {
    return this.productsService.remove(product_id);
  }
}

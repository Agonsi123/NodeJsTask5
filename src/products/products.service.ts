import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Repository } from 'typeorm/browser/repository/Repository.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.productRepository.create(createProductDto);
    return await this.productRepository.save(product);
  }

  async findAll(page = 1, limit = 10) {
    const [products, total] = await this.productRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data: products, total, page, limit };
  }

  async findOne(id: number) {
    return await this.productRepository.findOne({ where: { productId: id, }, });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.productRepository.update({ productId: id }, updateProductDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.productRepository.delete({ productId: id });
    return { message: 'Product removed successfully' };
  }
}

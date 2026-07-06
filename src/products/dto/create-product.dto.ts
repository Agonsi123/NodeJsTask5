import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({example: 'Product Name', description: 'The name of the product'})
  @IsString()
  productName!: string;

  @ApiProperty({example: 'Product Description', description: 'The description of the product'})
  @IsString()
  productDescription!: string;

  @ApiProperty({example: 19.99, description: 'The cost of the product'})
  @IsNumber()
  productCost!: number;

  @ApiProperty()
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  productPicture!: string[];
}


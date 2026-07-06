import {Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn} from "typeorm";

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  productId!: number;

  @Column()
  productName!: string;

  @Column('text')
  productDescription!: string;

  @Column('float')
  productCost!: number;

  @Column('text', {array: true,})
  productPicture!: string[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

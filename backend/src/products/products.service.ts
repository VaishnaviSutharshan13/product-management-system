import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto, userId: number) {
    const product = await this.prisma.product.create({
      data: {
        ...createProductDto,
        price: createProductDto.price,
        userId,
      },
    });

    return this.normalizeProduct(product);
  }

  async findAll() {
    const products = await this.prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return products.map((product) => this.normalizeProduct(product));
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.ensureProductExists(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: {
        ...updateProductDto,
      },
    });

    return this.normalizeProduct(product);
  }

  async remove(id: number) {
    await this.ensureProductExists(id);
    await this.prisma.product.delete({ where: { id } });

    return {
      message: 'Product deleted successfully',
    };
  }

  private async ensureProductExists(id: number): Promise<void> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
  }

  private normalizeProduct(product: {
    id: number;
    name: string;
    description: string;
    price: { toNumber: () => number } | number;
    createdAt: Date;
  }) {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price:
        typeof product.price === 'number'
          ? product.price
          : product.price.toNumber(),
      createdAt: product.createdAt,
    };
  }
}

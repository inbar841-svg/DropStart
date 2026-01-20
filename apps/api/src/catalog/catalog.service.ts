import { Injectable } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class CatalogService {
    constructor(private prisma: PrismaService) { }

    async create(createProductDto: CreateProductDto) {
        const { variants, ...productData } = createProductDto;

        return this.prisma.product.create({
            data: {
                ...productData,
                variants: {
                    create: variants,
                },
            },
            include: {
                variants: true,
            },
        });
    }

    async findAll() {
        return this.prisma.product.findMany({
            include: { variants: true },
        });
    }

    async findOne(slug: string) {
        return this.prisma.product.findUnique({
            where: { slug },
            include: { variants: true },
        });
    }
}

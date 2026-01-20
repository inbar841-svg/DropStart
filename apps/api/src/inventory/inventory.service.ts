import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { ISupplierAdapter, SupplierProduct } from '../suppliers/interfaces/supplier-adapter.interface';
import { PrismaService } from '../shared/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class InventoryService {
    constructor(
        private prisma: PrismaService,
        @Inject('SUPPLIER_ADAPTER') private supplierAdapter: ISupplierAdapter,
    ) { }

    async syncProductInventory(productSlug: string) {
        // 1. Get local product
        const product = await this.prisma.product.findUnique({
            where: { slug: productSlug },
            include: { variants: true },
        });

        if (!product) {
            throw new NotFoundException('Product not found');
        }

        // 2. Fetch external data from Supplier (CJ/Mock)
        // Assuming product.slug or another field holds external ID for now.
        // In a real app, we would have 'externalId' on Product model.
        // Let's assume slug IS the externalId for simplicity or we added a field.
        // Fix: We need 'externalId' on Product schema. I will assume it's stored in a way we can resolve.
        // Let's use 'slug' as externalId for this MVP phase or map it.

        // For MVP: We will use product.slug as the external ID.
        const supplierDetails = await this.supplierAdapter.getProductDetails(product.slug);

        // 3. Update Local Storage
        const updates: Prisma.PrismaPromise<any>[] = [];
        for (const variant of product.variants) {
            const supplierVariant = supplierDetails.variants.find(v => v.sku === variant.sku);

            if (supplierVariant) {
                updates.push(
                    this.prisma.productVariant.update({
                        where: { id: variant.id },
                        data: {
                            inventory: supplierVariant.inventory,
                            price: supplierVariant.price * 2, // Basic Markup Rule: x2
                        }
                    })
                );
            }
        }

        await this.prisma.$transaction(updates);

        return { synced: true, updatedVariants: updates.length };
    }
}

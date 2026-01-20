import { Injectable } from '@nestjs/common';
import { ISupplierAdapter, ProductSearchResult, SupplierProduct } from '../interfaces/supplier-adapter.interface';

@Injectable()
export class MockAdapter implements ISupplierAdapter {
  async searchProducts(query: string): Promise<ProductSearchResult> {
    return {
      total: 1,
      items: [
        {
          externalId: 'mock-1',
          title: `Mock Product - ${query}`,
          price: 10.99,
          image: 'https://via.placeholder.com/150',
          variants: [
            {
              externalId: 'mock-1-v1',
              sku: 'MOCK-BLK-L',
              price: 10.99,
              inventory: 100,
              attributes: { color: 'Black', size: 'L' },
            },
          ],
        },
      ],
    };
  }

  async getProductDetails(externalId: string): Promise<SupplierProduct> {
    return {
      externalId,
      title: 'Detailed Mock Product',
      price: 12.50,
      image: 'https://via.placeholder.com/300',
      variants: [],
    };
  }

  async checkInventory(externalId: string): Promise<number> {
    return 50; // Always available
  }
}

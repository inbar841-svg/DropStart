import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ISupplierAdapter, ProductSearchResult, SupplierProduct } from '../interfaces/supplier-adapter.interface';

@Injectable()
export class CJDropshippingAdapter implements ISupplierAdapter {
    private readonly baseUrl = 'https://developers.cjdropshipping.com/api2.0/v1';
    private readonly apiKey = process.env.CJ_API_KEY;

    private async fetchCJ(endpoint: string, method: 'GET' | 'POST' = 'GET', body?: any) {
        if (!this.apiKey) {
            throw new InternalServerErrorException('CJ_API_KEY is not configured');
        }

        const headers = {
            'CJ-Access-Token': this.apiKey,
            'Content-Type': 'application/json',
        };

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`CJ API Error [${endpoint}]:`, errorText);
            throw new InternalServerErrorException(`CJ API Request Failed: ${response.statusText}`);
        }

        const data = await response.json();
        if (data.result === false) {
            // CJ often returns 200 OK but with result: false in body
            throw new InternalServerErrorException(`CJ API Error: ${data.message}`);
        }
        return data;
    }

    async searchProducts(query: string): Promise<ProductSearchResult> {
        // Mapping to CJ's product/list endpoint (hypothetical mapping based on standard CJ API structures)
        // We would refine this with actual API docs.
        const response = await this.fetchCJ('/product/list', 'GET');
        // Note: GET requests often take query params, POST takes body. CJ mostly uses GET with params for lists.
        // However, for this implementation ensuring we have a structure.
        // Let's assume a simplified search flow for now.

        // In a real scenario, we'd map "query" to "keywords" param.
        const searchUrl = `/product/list?keywords=${encodeURIComponent(query)}`;
        const data = await this.fetchCJ(searchUrl);

        if (!data.data || !data.data.list) {
            return { items: [], total: 0 };
        }

        const items = data.data.list.map((item: any) => ({
            externalId: item.pid,
            title: item.productName,
            price: item.sellPrice,
            image: item.productImage,
            variants: [], // List is summary, variants usually detailed
        }));

        return {
            items,
            total: data.data.total || items.length,
        };
    }

    async getProductDetails(externalId: string): Promise<SupplierProduct> {
        const data = await this.fetchCJ(`/product/query?pid=${externalId}`);

        if (!data.data) {
            throw new InternalServerErrorException('Product not found');
        }

        const product = data.data;

        const variants = product.variants ? product.variants.map((v: any) => ({
            externalId: v.vid,
            sku: v.sku,
            price: v.sellPrice,
            inventory: v.inventory,
            attributes: { size: v.size, color: v.color } // Typical attributes
        })) : [];

        return {
            externalId: product.pid,
            title: product.productName,
            price: product.sellPrice,
            image: product.productImage,
            variants,
        };
    }

    async checkInventory(externalId: string): Promise<number> {
        // CJ usually provides real-time inventory in product details or a specific stock endpoint
        const details = await this.getProductDetails(externalId);
        return details.variants.reduce((acc, v) => acc + v.inventory, 0);
    }
}

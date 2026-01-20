export interface ProductSearchResult {
  items: SupplierProduct[];
  total: number;
}

export interface SupplierProduct {
  externalId: string;
  title: string;
  price: number;
  image: string;
  variants: SupplierVariant[];
}

export interface SupplierVariant {
  externalId: string;
  sku: string;
  price: number;
  inventory: number;
  attributes: Record<string, any>;
}

export interface ISupplierAdapter {
  searchProducts(query: string): Promise<ProductSearchResult>;
  getProductDetails(externalId: string): Promise<SupplierProduct>;
  checkInventory(externalId: string): Promise<number>;
}

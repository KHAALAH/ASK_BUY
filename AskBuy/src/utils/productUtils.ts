import { mockProducts } from '../data/mockProducts';
import type { Product } from '../data/mockProducts';

export interface ExtendedProduct extends Product {
  isVendor?: boolean;
}

export function getCombinedProducts(): ExtendedProduct[] {
  const saved = localStorage.getItem('askbuy_vendor_products');
  const vendorProducts: Product[] = saved ? JSON.parse(saved) : [];
  
  const mappedVendor = vendorProducts.map(p => ({ ...p, isVendor: true }));
  const mappedMock = mockProducts.map(p => ({ ...p, isVendor: false }));
  
  return [...mappedVendor, ...mappedMock];
}

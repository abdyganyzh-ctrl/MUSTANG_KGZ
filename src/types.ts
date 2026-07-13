export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'electronics' | 'chemistry' | 'insurance';
  specs: string[];
  inStock: boolean;
  catalogType?: 'offline' | 'import';
}

export type VehicleType = 'passenger' | 'truck' | 'bus' | 'motorcycle' | 'microbus';

export interface CalculationResult {
  basePrice: number;
  tax: number;
  totalPrice: number;
  details: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  productId: string;
  productName: string;
  productPrice: number;
  catalogType: 'offline' | 'import';
  status: 'new' | 'processing' | 'completed';
  createdAt: string;
}

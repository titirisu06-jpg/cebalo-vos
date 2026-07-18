export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'mates' | 'termos' | 'bombillas' | 'accesorios';
  image: string;
  isPopular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

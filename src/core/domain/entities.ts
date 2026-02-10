
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export class Cart {
  constructor(private readonly items: CartItem[] = []) {}

  getItems(): CartItem[] {
    return [...this.items];
  }

  addItem(product: Product): Cart {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      const newItems = this.items.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      return new Cart(newItems);
    }
    return new Cart([...this.items, { ...product, quantity: 1 }]);
  }

  updateQuantity(id: string, delta: number): Cart {
    const existing = this.items.find(item => item.id === id);
    if (existing && existing.quantity + delta > 0) {
      const newItems = this.items.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + delta } : item
      );
      return new Cart(newItems);
    }
    return new Cart(this.items.filter(item => item.id !== id));
  }

  get totalAmount(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  get itemsCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

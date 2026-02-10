
/**
 * Representa un producto en el catálogo.
 * Sigue el principio de Entidad de Dominio: es un objeto simple con datos.
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

/**
 * Representa un item dentro del carrito de compras.
 * Extiende Product añadiendo la cantidad.
 */
export interface CartItem extends Product {
  quantity: number;
}

/**
 * Detalles de contacto y envío del cliente.
 */
export interface CustomerDetails {
  name: string;
  address: string;
  phone: string;
  email: string;
}

/**
 * Clase de Dominio: Cart (Carrito de Compras)
 * Implementa lógica de negocio inmutable (Screaming Architecture).
 * Cada operación devuelve una nueva instancia del carrito, facilitando el seguimiento de estados.
 */
export class Cart {
  constructor(private readonly items: CartItem[] = []) {}

  /**
   * Obtiene una copia de los items actuales para evitar mutaciones externas.
   */
  getItems(): CartItem[] {
    return [...this.items];
  }

  /**
   * Añade un producto al carrito o incrementa su cantidad si ya existe.
   * @param product El producto a añadir
   * @returns Una nueva instancia de Cart
   */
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

  /**
   * Actualiza la cantidad de un item específico.
   * @param id ID del producto
   * @param delta Cantidad a sumar (puede ser negativa)
   * @returns Una nueva instancia de Cart
   */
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

  /**
   * Calcula el monto total del carrito.
   */
  get totalAmount(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /**
   * Cuenta la cantidad total de productos (unidades).
   */
  get itemsCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Verifica si el carrito no tiene productos.
   */
  isEmpty(): boolean {
    return this.items.length === 0;
  }
}


import { type StoreConfig, type Product } from './types';

export const STORE_CONFIG: StoreConfig = {
  name: "Gourmet Direct",
  tagline: "Sabor Artesanal en tu Mesa",
  description: "Llevamos lo mejor de la cocina artesanal directamente a tu puerta. Productos frescos, locales y de la más alta calidad.",
  logo: "https://picsum.photos/seed/food/200/200",
  primaryColor: "indigo-600", // Tailwind color name (must be compatible with bg- and text-)
  whatsappNumber: "56930599095", // Change to client's number
  currency: "CLP",
  currencySymbol: "$",
  flowApiKey: import.meta.env.PUBLIC_FLOW_API_KEY,
  flowSecretKey: import.meta.env.PUBLIC_FLOW_SECRET_KEY
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Pan Artesanal Masa Madre",
    description: "Crujiente por fuera, suave por dentro. 1kg de puro sabor.",
    price: 4500,
    image: "https://picsum.photos/seed/bread/400/400",
    category: "Panadería"
  },
  {
    id: "2",
    name: "Aceite de Oliva Extra Virgen",
    description: "Primera prensada en frío, envase de 500ml.",
    price: 8900,
    image: "https://picsum.photos/seed/oil/400/400",
    category: "Despensa"
  },
  {
    id: "3",
    name: "Queso Mantecoso Regional",
    description: "Queso de fundido perfecto, trozo de 500g.",
    price: 6200,
    image: "https://picsum.photos/seed/cheese/400/400",
    category: "Lácteos"
  },
  {
    id: "4",
    name: "Café en Grano Tostado",
    description: "100% Arábica, notas de chocolate y caramelo. 250g.",
    price: 7500,
    image: "https://picsum.photos/seed/coffee/400/400",
    category: "Cafetería"
  },
  {
    id: "5",
    name: "Mermelada de Frutos Rojos",
    description: "Hecha con frutas de estación, sin conservantes. 300g.",
    price: 3800,
    image: "https://picsum.photos/seed/jam/400/400",
    category: "Dulces"
  }
];

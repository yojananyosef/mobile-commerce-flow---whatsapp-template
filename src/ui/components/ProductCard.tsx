
import React from 'react';
import { type Product } from '../../types';
import { STORE_CONFIG } from '../../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full transition-transform active:scale-95 duration-100">
      <div className="relative aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-gray-600 shadow-sm">
          {product.category}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-800 text-base mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900">
            {STORE_CONFIG.currencySymbol}{product.price.toLocaleString('es-CL')}
          </span>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg active:ring-4 active:ring-primary-light transition-all"
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

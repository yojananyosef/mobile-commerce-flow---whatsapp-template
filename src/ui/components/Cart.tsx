
import React from 'react';
import { type CartItem } from '../../types';
import { STORE_CONFIG } from '../../constants';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onToggle: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ items, isOpen, onToggle, onUpdateQuantity, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) {
    if (itemCount === 0) return null;
    return (
      <button 
        onClick={onToggle}
        className="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-2xl z-50 flex items-center gap-3 animate-bounce shadow-primary"
      >
        <div className="relative">
          <i className="fas fa-shopping-cart text-xl"></i>
          <span className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center ring-2 ring-white">
            {itemCount}
          </span>
        </div>
        <span className="font-bold">{STORE_CONFIG.currencySymbol}{total.toLocaleString('es-CL')}</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex flex-col">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onToggle}></div>
      <div className="mt-auto bg-white rounded-t-[2.5rem] relative h-[85vh] flex flex-col shadow-2xl animate-slide-up">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-4 mb-2"></div>
        
        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Tu Pedido</h2>
          <button onClick={onToggle} className="text-gray-400 p-2"><i className="fas fa-times text-xl"></i></button>
        </div>

        <div className="flex-grow overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <i className="fas fa-shopping-basket text-6xl mb-4"></i>
              <p className="text-lg">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt={item.name} />
                  <div className="flex-grow">
                    <h4 className="font-bold text-gray-800 text-sm leading-tight">{item.name}</h4>
                    <p className="text-gray-500 text-xs">{STORE_CONFIG.currencySymbol}{item.price.toLocaleString('es-CL')}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 active:scale-90"
                    >
                      <i className="fas fa-minus text-[10px]"></i>
                    </button>
                    <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 active:scale-90"
                    >
                      <i className="fas fa-plus text-[10px]"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 bg-white border-t border-gray-50 space-y-4">
          <div className="flex items-center justify-between text-lg">
            <span className="text-gray-500 font-medium">Total a pagar</span>
            <span className="text-2xl font-black text-gray-900">{STORE_CONFIG.currencySymbol}{total.toLocaleString('es-CL')}</span>
          </div>
          <button 
            onClick={onCheckout}
            disabled={items.length === 0}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98]"
          >
            Continuar al Pago
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;


import React, { useState, useCallback, useMemo } from 'react';
import { type CustomerDetails, AppStep } from './types';
import { STORE_CONFIG, PRODUCTS } from './constants';
import Header from './ui/components/Header';
import ProductCard from './ui/components/ProductCard';
import CartComponent from './ui/components/Cart';
import CheckoutForm from './ui/components/CheckoutForm';

// Hexagonal Architecture Imports
import { useCart } from './ui/hooks/useCart';
import { FlowPaymentAdapter } from './infrastructure/adapters/FlowPaymentAdapter';
import { WhatsAppNotificationAdapter } from './infrastructure/adapters/WhatsAppNotificationAdapter';
import { CheckoutUseCase } from './core/application/CheckoutUseCase';

// Initialize Infrastructure
const paymentService = new FlowPaymentAdapter(
  STORE_CONFIG.flowApiKey || '',
  STORE_CONFIG.flowSecretKey || ''
);
const notificationService = new WhatsAppNotificationAdapter();
const checkoutUseCase = new CheckoutUseCase(paymentService, notificationService);

export const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.CATALOG);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Domain Hook
  const { cart, items, totalAmount, addToCart, updateQuantity, clearCart } = useCart();

  const handleCheckoutInit = () => {
    setIsCartOpen(false);
    setStep(AppStep.CHECKOUT);
  };

  const processPayment = async (details: CustomerDetails) => {
    setLoading(true);
    try {
      // Execute Use Case
      const paymentResponse = await checkoutUseCase.execute(cart, details, STORE_CONFIG.name);
      
      // Guardar el carrito y detalles del cliente en localStorage para recuperarlos en la página de éxito
      const orderData = {
        items: items.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        customer: details,
        orderId: paymentResponse.orderId
      };
      
      localStorage.setItem(`order_${paymentResponse.orderId}`, JSON.stringify(orderData));
      
      console.log('Redirecting to Flow:', paymentResponse.url);
      
      // Redirigir al usuario a Flow de forma real
      window.location.href = paymentResponse.url;

    } catch (error) {
      console.error('Payment error:', error);
      alert('Hubo un problema al procesar el pago. Verifica tus credenciales de Flow en constants.tsx');
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (step) {
      case AppStep.CATALOG:
        return (
          <div className="pb-24">
            <Header />
            <div className="p-4 grid grid-cols-2 gap-4">
              {PRODUCTS.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          </div>
        );
      case AppStep.CHECKOUT:
        return <CheckoutForm onNext={processPayment} onBack={() => setStep(AppStep.CATALOG)} />;
      case AppStep.SUCCESS:
        return (
          <div className="h-screen flex flex-col items-center justify-center p-8 text-center bg-white">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-6 animate-bounce">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Pago Exitoso!</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Tu pedido ha sido procesado. Te hemos redirigido a WhatsApp para confirmar los detalles finales con el vendedor.
            </p>
            <button 
              onClick={() => {
                clearCart();
                setStep(AppStep.CATALOG);
              }}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg"
            >
              Volver a la Tienda
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-gray-50 shadow-2xl">
      {renderContent()}
      
      {step === AppStep.CATALOG && (
        <CartComponent 
          items={items} 
          isOpen={isCartOpen} 
          onToggle={() => setIsCartOpen(!isCartOpen)}
          onUpdateQuantity={updateQuantity}
          onCheckout={handleCheckoutInit}
        />
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex flex-col items-center justify-center text-white">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4"></div>
          <p className="font-bold text-lg">Procesando Pago...</p>
          <p className="text-sm opacity-70">Conectando con Flow Sandbox</p>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;

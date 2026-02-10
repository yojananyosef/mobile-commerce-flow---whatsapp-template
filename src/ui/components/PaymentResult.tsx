import React, { useEffect, useState } from 'react';
import { STORE_CONFIG } from '../../constants';

interface PaymentResultProps {
  initialData?: any;
  serverError?: string;
}

export const PaymentResult: React.FC<PaymentResultProps> = ({ initialData, serverError }) => {
  const [status, setStatus] = useState<'loading' | 'success' | 'failure' | 'pending'>('loading');
  const [orderData, setOrderData] = useState<any>(null);

  useEffect(() => {
    const checkStatus = async () => {
      // Si ya tenemos datos del servidor (POST), los usamos directamente
      if (initialData) {
        setOrderData(initialData);
        if (initialData.status === 2) {
          setStatus('success');
          handleWhatsAppRedirect(initialData);
        } else if (initialData.status === 1) {
          setStatus('pending');
        } else {
          setStatus('failure');
        }
        return;
      }

      if (serverError) {
        setStatus('failure');
        return;
      }

      // Fallback para GET (si el usuario refresca la página o Flow usa GET)
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get('token');

      if (!token) {
        setStatus('failure');
        return;
      }

      try {
        const formData = new FormData();
        formData.append('token', token);
        
        const response = await fetch('/api/payment/status', {
          method: 'POST',
          body: formData
        });
        const data = await response.json();

        if (data.status === 2) {
          setStatus('success');
          setOrderData(data);
          handleWhatsAppRedirect(data);
        } else if (data.status === 1) {
          setStatus('pending');
        } else {
          setStatus('failure');
        }
      } catch (error) {
        console.error('Error verificando pago:', error);
        setStatus('failure');
      }
    };

    const handleWhatsAppRedirect = (data: any) => {
      setTimeout(() => {
        let itemsList = '';
        
        // Intentar recuperar el detalle del carrito desde localStorage usando el commerceOrder
        const savedOrder = localStorage.getItem(`order_${data.commerceOrder}`);
        
        if (savedOrder) {
          try {
            const orderDetails = JSON.parse(savedOrder);
            if (orderDetails.items && Array.isArray(orderDetails.items)) {
              itemsList = '\n\n*Productos:*\n' + orderDetails.items
                .map((item: any) => `- ${item.name} (x${item.quantity}): $${(item.price * item.quantity).toLocaleString('es-CL')}`)
                .join('\n');
            }
          } catch (e) {
            console.error('Error parsing localStorage order:', e);
          }
        } else {
          // Fallback por si no hay localStorage (por ejemplo, cambio de dispositivo)
          console.warn('No order details found in localStorage for order:', data.commerceOrder);
        }

        const message = `¡Hola! Acabo de realizar un pago por Flow.\n\n` +
                        `*Orden:* ${data.commerceOrder}\n` +
                        `*Monto:* $${Number(data.amount).toLocaleString('es-CL')}\n` +
                        `*Estado:* Pagado ✅${itemsList}\n\n` +
                        `Por favor, procesen mi pedido.`;
                        
        const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
        
        // Limpiar el localStorage después de usarlo
        localStorage.removeItem(`order_${data.commerceOrder}`);
        
        window.location.href = whatsappUrl;
      }, 3000);
    };

    checkStatus();
  }, [initialData, serverError]);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
      {status === 'loading' && (
        <div className="space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <h2 className="text-xl font-semibold text-gray-800">Verificando tu pago...</h2>
          <p className="text-gray-500">Estamos confirmando la transacción con Flow.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-check text-4xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">¡Pago Exitoso!</h2>
          <p className="text-gray-600">Tu pedido <span className="font-mono font-bold text-gray-800">#{orderData?.commerceOrder}</span> ha sido procesado correctamente.</p>
          <div className="bg-blue-50 p-4 rounded-xl mt-6">
            <p className="text-blue-700 text-sm font-medium">
              <i className="fas fa-info-circle mr-2"></i>
              Serás redirigido a WhatsApp en unos segundos para finalizar tu pedido...
            </p>
          </div>
        </div>
      )}

      {status === 'failure' && (
        <div className="space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="bg-red-100 text-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-times text-4xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Pago Fallido</h2>
          <p className="text-gray-600">No pudimos procesar tu pago. Por favor, intenta nuevamente o contacta a soporte.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-6 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all w-full"
          >
            Volver a la tienda
          </button>
        </div>
      )}

      {status === 'pending' && (
        <div className="space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="bg-yellow-100 text-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-clock text-4xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Pago Pendiente</h2>
          <p className="text-gray-600">Tu pago está siendo procesado por tu institución financiera.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-6 bg-gray-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all w-full"
          >
            Volver a la tienda
          </button>
        </div>
      )}
    </div>
  );
};

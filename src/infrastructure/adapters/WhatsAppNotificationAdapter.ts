
import { type INotificationService } from '../../core/ports/interfaces';
import { type CustomerDetails, type CartItem } from '../../core/domain/entities';
import { STORE_CONFIG } from '../../constants';

export class WhatsAppNotificationAdapter implements INotificationService {
  sendOrderConfirmation(customer: CustomerDetails, items: CartItem[], total: number): void {
    const itemDetails = items.map(i => `• ${i.quantity}x ${i.name} ($${(i.price * i.quantity).toLocaleString('es-CL')})`).join('\n');
    
    const message = `✅ *NUEVO PEDIDO PAGADO*
---
*Tienda:* ${STORE_CONFIG.name}
*Cliente:* ${customer.name}
*Teléfono:* ${customer.phone}
*Email:* ${customer.email}
*Dirección:* ${customer.address}

*Detalle:*
${itemDetails}

*Total:* ${STORE_CONFIG.currencySymbol}${total.toLocaleString('es-CL')}
*Estado:* PAGADO VÍA FLOW
---
¡Por favor procesar el envío!`;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://api.whatsapp.com/send?phone=${STORE_CONFIG.whatsappNumber}&text=${encodedMessage}`;
    
    window.open(url, '_blank');
  }
}

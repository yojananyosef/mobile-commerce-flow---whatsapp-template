
import { type IPaymentService, type INotificationService } from '../ports/interfaces';
import { type CustomerDetails, Cart } from '../domain/entities';

export class CheckoutUseCase {
  constructor(
    private readonly paymentService: IPaymentService,
    private readonly notificationService: INotificationService
  ) {}

  async execute(cart: Cart, customer: CustomerDetails, storeName: string): Promise<{ url: string; token: string; orderId: string }> {
    if (cart.isEmpty()) {
      throw new Error('El carrito está vacío');
    }

    const orderId = `ORDER-${Date.now()}`;
    const paymentRequest = {
      amount: cart.totalAmount,
      email: customer.email,
      orderId: orderId,
      subject: `Pedido en ${storeName}`,
    };

    const response = await this.paymentService.createPayment(paymentRequest);
    return { ...response, orderId };
  }

  notifySuccess(cart: Cart, customer: CustomerDetails): void {
    this.notificationService.sendOrderConfirmation(customer, cart.getItems(), cart.totalAmount);
  }
}

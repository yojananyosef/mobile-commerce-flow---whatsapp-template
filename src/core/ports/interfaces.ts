
import { type CustomerDetails } from '../domain/entities';

export interface PaymentRequest {
  amount: number;
  email: string;
  orderId: string;
  subject: string;
  items?: any[];
}

export interface PaymentResponse {
  url: string;
  token: string;
  orderId: string;
}

export interface IPaymentService {
  createPayment(request: PaymentRequest): Promise<PaymentResponse>;
  verifyPayment(token: string): Promise<boolean>;
}

export interface INotificationService {
  sendOrderConfirmation(customer: CustomerDetails, items: any[], total: number): void;
}

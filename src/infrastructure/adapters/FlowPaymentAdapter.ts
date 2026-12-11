
import { type IPaymentService, type PaymentRequest, type PaymentResponse } from '../../core/ports/interfaces';

export class FlowPaymentAdapter implements IPaymentService {
  private readonly baseUrl = '/api-flow';
  private readonly apiKey: string;
  private readonly secretKey: string;

  constructor(apiKey: string, secretKey: string) {
    this.apiKey = apiKey;
    this.secretKey = secretKey;
  }

  private async signParams(params: Record<string, any>): Promise<string> {
    const sortedKeys = Object.keys(params).sort();
    let toSign = '';
    for (const key of sortedKeys) {
      toSign += key + params[key];
    }

    const encoder = new TextEncoder();
    const keyData = encoder.encode(this.secretKey);
    const messageData = encoder.encode(toSign);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
    return Array.from(new Uint8Array(signature))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    // Usar URL absoluta para evitar problemas con fetch en algunos entornos
    const apiUrl = window.location.origin + import.meta.env.BASE_URL + 'api/payment/create';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: request.amount,
        email: request.email,
        orderId: request.orderId,
        subject: request.subject,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error creating Flow payment');
    }

    const data = await response.json();
    return {
      url: data.url,
      token: data.token,
      orderId: request.orderId
    };
  }

  async verifyPayment(token: string): Promise<boolean> {
    const params: Record<string, any> = {
      apiKey: this.apiKey,
      token: token,
    };

    const signature = await this.signParams(params);
    params.s = signature;

    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${this.baseUrl}/payment/getStatus?${queryString}`);

    if (!response.ok) return false;

    const data = await response.json();
    return data.status === 2; // 2 = Paid in Flow
  }
}

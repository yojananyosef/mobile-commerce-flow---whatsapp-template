import crypto from 'crypto';
import type { APIRoute } from 'astro';

const FLOW_API_URL = 'https://sandbox.flow.cl/api';

function signParams(params: Record<string, string>, secretKey: string): string {
  const sortedKeys = Object.keys(params).sort();
  let toSign = '';
  for (const key of sortedKeys) {
    toSign += key + params[key];
  }
  console.log('--- SIGNATURE DEBUG ---');
  console.log('String to sign:', toSign);
  const signature = crypto.createHmac('sha256', secretKey).update(toSign).digest('hex');
  console.log('Generated signature:', signature);
  console.log('-----------------------');
  return signature;
}

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const { amount, email, orderId, subject, optional } = body;

    const apiKey = import.meta.env.FLOW_API_KEY || process.env.FLOW_API_KEY || import.meta.env.PUBLIC_FLOW_API_KEY;
    const secretKey = import.meta.env.FLOW_SECRET_KEY || process.env.FLOW_SECRET_KEY || import.meta.env.PUBLIC_FLOW_SECRET_KEY;

    if (!apiKey || !secretKey) {
      return new Response(JSON.stringify({ 
        message: 'Error de configuración: FLOW_API_KEY o FLOW_SECRET_KEY no encontrados.' 
      }), { status: 500 });
    }

    // Determinar la URL base dinámicamente
    const origin = url.origin;

    const params: Record<string, string> = {
      apiKey: apiKey.trim(),
      amount: amount.toString(),
      currency: 'CLP',
      email: email,
      commerceOrder: orderId.toString(),
      subject: subject,
      urlConfirmation: `${origin}/api/payment/confirm`,
      urlReturn: `${origin}/payment/result`,
    };

    if (optional) {
      params.optional = optional;
    }

    // Firmar
    params.s = signParams(params, secretKey.trim());

    console.log('Sending request to Flow with params:', params);

    // Usar URLSearchParams para application/x-www-form-urlencoded nativo
    const formData = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      formData.append(key, value);
    }

    const response = await fetch(`${FLOW_API_URL}/payment/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    const responseText = await response.text();
    console.log('Flow API status:', response.status);
    console.log('Flow API raw response:', responseText);

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      return new Response(JSON.stringify({ 
        message: 'La API de Flow no devolvió un JSON válido',
        rawResponse: responseText 
      }), { status: 502 });
    }

    if (!response.ok) {
      return new Response(JSON.stringify({ 
        message: data.message || 'Error retornado por la API de Flow',
        flowError: data
      }), { status: response.status });
    }

    return new Response(JSON.stringify({
      url: `${data.url}?token=${data.token}`,
      token: data.token
    }), { status: 200 });

  } catch (error: any) {
    console.error('API ROUTE ERROR:', error);
    return new Response(JSON.stringify({ message: error.message }), { status: 500 });
  }
};

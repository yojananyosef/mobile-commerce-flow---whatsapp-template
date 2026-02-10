import crypto from 'crypto';
import type { APIRoute } from 'astro';

const FLOW_API_URL = 'https://sandbox.flow.cl/api/payment';

function signParams(params: Record<string, string>, secretKey: string): string {
  const sortedKeys = Object.keys(params).sort();
  let toSign = '';
  for (const key of sortedKeys) {
    toSign += key + params[key];
  }
  return crypto.createHmac('sha256', secretKey).update(toSign).digest('hex');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const token = formData.get('token');
    
    console.log('--- FLOW REDIRECT DEBUG ---');
    console.log('Token received via POST:', token);

    if (!token) {
      return new Response(JSON.stringify({ message: 'Token no encontrado en el POST de Flow' }), { status: 400 });
    }

    const apiKey = import.meta.env.FLOW_API_KEY || process.env.FLOW_API_KEY || import.meta.env.PUBLIC_FLOW_API_KEY;
    const secretKey = import.meta.env.FLOW_SECRET_KEY || process.env.FLOW_SECRET_KEY || import.meta.env.PUBLIC_FLOW_SECRET_KEY;

    const params: Record<string, string> = {
      apiKey: apiKey.trim(),
      token: token.toString()
    };

    params.s = signParams(params, secretKey.trim());

    const query = new URLSearchParams(params).toString();
    const urlToCheck = `${FLOW_API_URL}/getStatus?${query}`;
    
    const response = await fetch(urlToCheck);
    const data = await response.json();
    
    console.log('Flow Status Response:', data);
    console.log('---------------------------');

    return new Response(JSON.stringify(data), { status: 200 });

  } catch (error: any) {
    console.error('STATUS API ERROR:', error);
    return new Response(JSON.stringify({ message: error.message }), { status: 500 });
  }
};

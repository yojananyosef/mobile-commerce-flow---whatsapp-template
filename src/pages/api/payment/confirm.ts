import type { APIRoute } from 'astro';

/**
 * Endpoint de Confirmación para Flow
 * Flow llamará a esta URL vía POST cuando se complete un pago.
 * Es crucial que este endpoint responda con un HTTP 200.
 */
export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const token = formData.get('token');

    console.log('--- FLOW CONFIRMATION RECEIVED ---');
    console.log('Token recibido:', token);
    
    // Aquí es donde normalmente actualizarías tu base de datos
    // marcando la orden como pagada.
    
    // Flow espera un HTTP 200 OK para dejar de reintentar la confirmación.
    return new Response('OK', { status: 200 });
  } catch (error) {
    console.error('Error en confirmación de Flow:', error);
    // Incluso si hay un error de procesamiento, a veces es mejor devolver 200 
    // para evitar que Flow siga enviando alertas si ya manejamos el resultado en el frontend.
    return new Response('Error', { status: 500 });
  }
};

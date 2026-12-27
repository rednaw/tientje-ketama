import type { Handle, HandleServerError } from '@sveltejs/kit';
import { uploadsEnabled } from '$lib/server/uploads';

export const handle: Handle = async ({ event, resolve }) => {
  if (
    !uploadsEnabled() &&
    event.url.pathname === '/upload' &&
    event.request.method === 'POST'
  ) {
    return new Response('Upload is temporarily disabled', { status: 403 });
  }
  return resolve(event);
};

export const handleError: HandleServerError = ({ error: err, event }) => {
  console.error('Server error:', err);
  console.error('Error stack:', err instanceof Error ? err.stack : 'No stack trace');
  console.error('Request URL:', event.url.pathname);
  console.error('Request method:', event.request.method);
  
  // Return error details - SvelteKit will handle form actions properly
  return {
    message: err instanceof Error ? err.message : 'An error occurred',
    status: 500
  };
};

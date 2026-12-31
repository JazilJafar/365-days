import { z } from 'zod';
export const noteInput = z.object({title:z.string().trim().min(3).max(80),body:z.string().trim().min(10).max(1600),color:z.enum(['butter','rose','blue','green','lilac']),done:z.boolean().default(false)}).strict();
export const reportInput = z.object({reason:z.string().trim().min(5).max(500)}).strict();
export function sameOrigin(request: Request) {
  // OAuth uses APP_URL, but writes must match the actual request origin.
  // Never accept a redirected cross-origin write or a missing/opaque origin.
  const origin = request.headers.get('origin');
  if (!origin || origin === 'null') return false;
  return origin === new URL(request.url).origin;
}

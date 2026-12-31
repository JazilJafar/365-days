import { z } from 'zod';
export const noteInput = z.object({title:z.string().trim().min(3).max(80),body:z.string().trim().min(10).max(1600),color:z.enum(['butter','rose','blue','green','lilac']),done:z.boolean().default(false)}).strict();
export const reportInput = z.object({reason:z.string().trim().min(5).max(500)}).strict();
export function sameOrigin(request: Request) {
  const expected = new URL(process.env.APP_URL || 'http://localhost:3000').origin;
  return request.headers.get('origin') === expected;
}

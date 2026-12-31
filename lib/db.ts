import { neon } from '@neondatabase/serverless';
export function db() { if (!process.env.DATABASE_URL) throw new Error('Database is not configured'); return neon(process.env.DATABASE_URL); }
export const configured = () => Boolean(process.env.DATABASE_URL && process.env.HCA_CLIENT_ID && process.env.HCA_CLIENT_SECRET && process.env.SESSION_SECRET && process.env.APP_URL);

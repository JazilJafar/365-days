import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import type { Viewer } from './types';
export const sessionCookie = 'days_session';
export const cookieOptions = {httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
function key() { const secret=process.env.SESSION_SECRET; if(!secret || secret.length<32) throw new Error('Set SESSION_SECRET to at least 32 random characters'); return new TextEncoder().encode(secret); }
export async function signSession(viewer:Viewer) { return new SignJWT({name:viewer.name}).setProtectedHeader({alg:'HS256'}).setSubject(viewer.id).setIssuedAt().setIssuer('365-days').setAudience('365-days').setExpirationTime('7d').sign(key()); }
export async function viewer():Promise<Viewer|null> { const token=(await cookies()).get(sessionCookie)?.value; if(!token)return null; try { const {payload}=await jwtVerify(token,key(),{algorithms:['HS256'],issuer:'365-days',audience:'365-days'}); return typeof payload.sub==='string' && typeof payload.name==='string' ? {id:payload.sub,name:payload.name}:null; } catch{return null;} }
export function isAdmin(id:string){return (process.env.ADMIN_IDS||'').split(',').map(x=>x.trim()).filter(Boolean).includes(id);}

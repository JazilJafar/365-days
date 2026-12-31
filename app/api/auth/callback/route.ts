import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {cookieOptions,sessionCookie,signSession} from '@/lib/auth';
import {db} from '@/lib/db';
export async function GET(request:Request){
 const origin=process.env.APP_URL||'http://localhost:3000';
 const fail=()=>{const r=NextResponse.redirect(new URL('/?auth=failed',origin));r.cookies.delete('days_oauth');return r;};
 try{
 const query=new URL(request.url).searchParams, raw=(await cookies()).get('days_oauth')?.value;
 if(!raw || query.has('error'))return fail();
 const stored=JSON.parse(raw);if(!query.get('state') || stored.state!==query.get('state') || !query.get('code'))return fail();
 const tokenResponse=await fetch('https://auth.hackclub.com/oauth/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({client_id:process.env.HCA_CLIENT_ID,client_secret:process.env.HCA_CLIENT_SECRET,code:query.get('code'),redirect_uri:`${origin}/api/auth/callback`,grant_type:'authorization_code',code_verifier:stored.verifier}),signal:AbortSignal.timeout(10000)});
 if(!tokenResponse.ok)return fail();const token=await tokenResponse.json();
 if(typeof token.access_token!=='string')return fail();
 const identityResponse=await fetch('https://auth.hackclub.com/api/v1/me',{headers:{Authorization:`Bearer ${token.access_token}`},cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!identityResponse.ok)return fail();const {identity}=await identityResponse.json();
 if(typeof identity?.id!=='string')return fail();
 const name=[identity.first_name,identity.last_name].filter(x=>typeof x==='string').join(' ').slice(0,100)||'Hack Clubber';
 await db()`INSERT INTO people (id,name,slack_id) VALUES (${identity.id},${name},${typeof identity.slack_id==='string'?identity.slack_id:null}) ON CONFLICT(id) DO UPDATE SET name=excluded.name,slack_id=excluded.slack_id`;
 const response=NextResponse.redirect(new URL('/?write=1',origin));response.cookies.delete('days_oauth');response.cookies.set(sessionCookie,await signSession({id:identity.id,name}),{...cookieOptions,maxAge:604800});return response;
 }catch{return fail();}
}

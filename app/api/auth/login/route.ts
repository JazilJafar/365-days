import {NextResponse} from 'next/server';
import {randomBytes,createHash} from 'node:crypto';
import {cookieOptions} from '@/lib/auth';
import {configured} from '@/lib/db';
export async function GET(){
 if(!configured()) return NextResponse.redirect(new URL('/?auth=setup',process.env.APP_URL||'http://localhost:3000'));
 const state=randomBytes(32).toString('base64url'), verifier=randomBytes(32).toString('base64url');
 const url=new URL('https://auth.hackclub.com/oauth/authorize');
 url.search=new URLSearchParams({client_id:process.env.HCA_CLIENT_ID!,redirect_uri:`${process.env.APP_URL}/api/auth/callback`,response_type:'code',scope:'name slack_id',state,code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'}).toString();
 const res=NextResponse.redirect(url);res.cookies.set('days_oauth',JSON.stringify({state,verifier}),{...cookieOptions,maxAge:600});return res;
}

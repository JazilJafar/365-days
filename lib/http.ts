import {NextResponse} from 'next/server';
import {viewer} from './auth';
import {db} from './db';
import {sameOrigin} from './validation';
export class ApiError extends Error {constructor(message:string,public status=400){super(message)}}
export async function mutation(request:Request){
 if(!sameOrigin(request))throw new ApiError('Please refresh and try again.',403);
 if(Number(request.headers.get('content-length')||0)>10000)throw new ApiError('That request is too large.',413);
 const user=await viewer();if(!user)throw new ApiError('Sign in with Hack Club first.',401);
 const sql=db();
 const rows=await sql`INSERT INTO rate_limits (person_id,bucket,hits) VALUES (${user.id},date_trunc('minute',now()),1) ON CONFLICT(person_id) DO UPDATE SET bucket=excluded.bucket,hits=CASE WHEN rate_limits.bucket=excluded.bucket THEN rate_limits.hits+1 ELSE 1 END WHERE rate_limits.bucket<>excluded.bucket OR rate_limits.hits<30 RETURNING hits`;
 if(!rows.length)throw new ApiError('Take a little breath. Try again in a minute.',429);
 return user;
}
export async function jsonBody(request:Request){
 const reader=request.body?.getReader();if(!reader)throw new ApiError('Invalid request.');
 const chunks:Uint8Array[]=[];let bytes=0;
 while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>10000){await reader.cancel();throw new ApiError('That request is too large.',413);}chunks.push(value);}
 const buffer=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){buffer.set(chunk,offset);offset+=chunk.length;}
 try{return JSON.parse(new TextDecoder().decode(buffer));}catch{throw new ApiError('Invalid request.');}
}
export function apiError(error:unknown){if(error instanceof ApiError)return NextResponse.json({error:error.message},{status:error.status});console.error('365 days request failed',error instanceof Error?error.name:'UnknownError');return NextResponse.json({error:'Something went wrong. Please try again.'},{status:503});}
export function validId(id:string){if(!/^[0-9a-f-]{36}$/i.test(id))throw new ApiError('Note not found.',404);}

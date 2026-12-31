import {NextResponse} from 'next/server';
import {sessionCookie} from '@/lib/auth';
import {sameOrigin} from '@/lib/validation';
export async function POST(request:Request){if(!sameOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});const response=NextResponse.json({ok:true});response.cookies.delete(sessionCookie);return response;}

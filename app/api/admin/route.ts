import {NextResponse} from 'next/server';
import {db} from '@/lib/db';
import {isAdmin,viewer} from '@/lib/auth';
import {mutation,apiError,ApiError,jsonBody,validId} from '@/lib/http';
export async function GET(){try{const user=await viewer();if(!user||!isAdmin(user.id))throw new ApiError('Not authorized.',403);const reports=await db()`SELECT r.id,r.note_id,r.reason,n.title,n.body,n.hidden FROM reports r JOIN notes n ON n.id=r.note_id ORDER BY r.created_at DESC LIMIT 100`;return NextResponse.json({reports},{headers:{'Cache-Control':'no-store'}});}catch(error){return apiError(error);}}
export async function POST(request:Request){try{const user=await mutation(request);if(!isAdmin(user.id))throw new ApiError('Not authorized.',403);const {id,hidden}=await jsonBody(request);validId(id);if(typeof hidden!=='boolean')throw new ApiError('Invalid request.');await db()`UPDATE notes SET hidden=${hidden} WHERE id=${id}`;return NextResponse.json({ok:true});}catch(error){return apiError(error);}}

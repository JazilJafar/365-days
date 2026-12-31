import {NextResponse} from 'next/server';
import {db} from '@/lib/db';
import {reportInput} from '@/lib/validation';
import {mutation,apiError,validId,ApiError,jsonBody} from '@/lib/http';
export async function POST(request:Request,{params}:{params:Promise<{id:string}>}){try{const user=await mutation(request),{id}=await params;validId(id);const parsed=reportInput.safeParse(await jsonBody(request));if(!parsed.success)throw new ApiError('Please give a reason, 5–500 characters.');const rows=await db()`INSERT INTO reports(note_id,person_id,reason) SELECT id,${user.id},${parsed.data.reason} FROM notes WHERE id=${id} AND hidden=false ON CONFLICT(note_id,person_id) DO UPDATE SET reason=excluded.reason RETURNING id`;if(!rows.length)throw new ApiError('Note not found.',404);return NextResponse.json({ok:true});}catch(error){return apiError(error);}}

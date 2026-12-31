import {NextResponse} from 'next/server';
import {db} from '@/lib/db';
import {mutation,apiError,validId,ApiError} from '@/lib/http';
export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}){try{const user=await mutation(request),{id}=await params;validId(id);const rows=await db()`DELETE FROM notes WHERE id=${id} AND person_id=${user.id} RETURNING id`;if(!rows.length)throw new ApiError('Note not found.',404);return NextResponse.json({ok:true});}catch(error){return apiError(error);}}

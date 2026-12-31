import {NextResponse} from 'next/server';
import {db} from '@/lib/db';
import {mutation,apiError,validId,ApiError} from '@/lib/http';
type Context={params:Promise<{id:string}>};
export async function PUT(request:Request,{params}:Context){try{const user=await mutation(request),{id}=await params;validId(id);const sql=db();const note=await sql`SELECT id FROM notes WHERE id=${id} AND hidden=false`;if(!note.length)throw new ApiError('Note not found.',404);await sql`INSERT INTO stars(note_id,person_id) VALUES (${id},${user.id}) ON CONFLICT DO NOTHING`;return NextResponse.json({ok:true});}catch(error){return apiError(error);}}
export async function DELETE(request:Request,{params}:Context){try{const user=await mutation(request),{id}=await params;validId(id);await db()`DELETE FROM stars WHERE note_id=${id} AND person_id=${user.id}`;return NextResponse.json({ok:true});}catch(error){return apiError(error);}}

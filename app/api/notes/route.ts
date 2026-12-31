import {NextResponse} from 'next/server';
import {configured,db} from '@/lib/db';
import {viewer,isAdmin} from '@/lib/auth';
import {demoNotes} from '@/lib/demo';
import {apiError,ApiError,mutation,jsonBody} from '@/lib/http';
import {noteInput} from '@/lib/validation';
export async function GET(request:Request){try{
 if(!configured())return NextResponse.json({notes:demoNotes,viewer:null,demo:true,hasMore:false,admin:false});
 const user=await viewer(), sql=db(), params=new URL(request.url).searchParams;
 const offset=Math.min(10000,Math.max(0,Number(params.get('offset'))||0));
 const notes=await sql`SELECT n.id,n.title,n.body,n.color,n.done,n.created_at,p.name AS author,(n.person_id=${user?.id||''}) AS mine,(SELECT count(*)::int FROM stars s WHERE s.note_id=n.id) AS stars,EXISTS(SELECT 1 FROM stars s WHERE s.note_id=n.id AND s.person_id=${user?.id||''}) AS starred FROM notes n JOIN people p ON p.id=n.person_id WHERE n.hidden=false ORDER BY n.created_at DESC,n.id DESC LIMIT 49 OFFSET ${offset}`;
 const mine=user?await sql`SELECT id,title,body,color,done FROM notes WHERE person_id=${user.id} AND hidden=false`:[];
 return NextResponse.json({notes:notes.slice(0,48),viewer:user,demo:false,hasMore:notes.length>48,mine:mine[0]||null,admin:user?isAdmin(user.id):false},{headers:{'Cache-Control':'private, no-store'}});
 }catch(error){return apiError(error);}}
export async function POST(request:Request){try{
 const user=await mutation(request), parsed=noteInput.safeParse(await jsonBody(request));
 if(!parsed.success)throw new ApiError('Use a title of 3–80 characters and a note of 10–1,600 characters.');
 const n=parsed.data;
 const result=await db()`INSERT INTO notes(person_id,title,body,color,done) VALUES (${user.id},${n.title},${n.body},${n.color},${n.done}) ON CONFLICT(person_id) DO UPDATE SET title=excluded.title,body=excluded.body,color=excluded.color,done=excluded.done,updated_at=now() WHERE notes.hidden=false RETURNING id`;
 if(!result.length)throw new ApiError('Your note is hidden by a moderator.',403);
 return NextResponse.json({id:result[0].id});
 }catch(error){return apiError(error);}}

import {NextResponse} from 'next/server';
import {db} from '@/lib/db';
import {viewer} from '@/lib/auth';
import {validId,apiError,ApiError} from '@/lib/http';
export async function GET(request:Request){try{const id=new URL(request.url).searchParams.get('id')||'';validId(id);const user=await viewer();const rows=await db()`SELECT n.id,n.title,n.body,n.color,n.done,n.created_at,p.name AS author,(n.person_id=${user?.id||''}) AS mine,(SELECT count(*)::int FROM stars s WHERE s.note_id=n.id) AS stars,EXISTS(SELECT 1 FROM stars s WHERE s.note_id=n.id AND s.person_id=${user?.id||''}) AS starred FROM notes n JOIN people p ON p.id=n.person_id WHERE n.id=${id} AND n.hidden=false`;if(!rows.length)throw new ApiError('That note is no longer on the wall.',404);return NextResponse.json({note:rows[0]},{headers:{'Cache-Control':'private, no-store'}});}catch(error){return apiError(error);}}

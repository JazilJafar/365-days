import {neon} from '@neondatabase/serverless';
import {readFileSync} from 'node:fs';
if(!process.env.DATABASE_URL)throw new Error('Set DATABASE_URL in .env.local first.');
const sql=neon(process.env.DATABASE_URL);
for(const statement of readFileSync(new URL('../db/schema.sql',import.meta.url),'utf8').split(';').map(x=>x.trim()).filter(Boolean)) await sql.query(statement);
console.log('Database migration complete.');

import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const html=fs.readFileSync('preview.html','utf8');
new vm.Script(html.match(/<script>([\s\S]*)<\/script>/)[1]);
let count=0;
function scan(dir){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
 const p=path.join(dir,f.name);
 if(f.isDirectory())scan(p);
 else if(/\.tsx?$/.test(f.name)){
 count++;const source=fs.readFileSync(p,'utf8');
 for(const match of source.matchAll(/from ['"](@\/[^'"]+)['"]/g)){
 const target=match[1].slice(2);
 if(!['.ts','.tsx','/index.ts','/index.tsx'].some(ext=>fs.existsSync(target+ext)))throw Error(`Missing import ${match[1]} in ${p}`);
 }
 }
 }
}
scan('app');scan('components');scan('lib');
for(const file of ['package.json','tsconfig.json'])JSON.parse(fs.readFileSync(file,'utf8'));
console.log(`PASS: preview JavaScript syntax, JSON config, and local alias imports across ${count} source files.`);
console.log('This check does not compile or typecheck TSX and does not test live services.');

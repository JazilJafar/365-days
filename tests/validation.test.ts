import {test} from 'node:test';
import assert from 'node:assert/strict';
import {noteInput,reportInput,sameOrigin} from '../lib/validation';
test('text notes trim and accept the intended fields',()=>{assert.deepEqual(noteInput.parse({title:'  Learn to draw  ',body:'  A page every day.  ',color:'rose'}),{title:'Learn to draw',body:'A page every day.',color:'rose',done:false});});
test('rejects images, owner spoofing, long titles and blank notes',()=>{const base={title:'A little promise',body:'Learn something new.',color:'butter'};for(const input of [{...base,image:'https://example.com/x.png'},{...base,person_id:'someone-else'},{...base,title:'x'.repeat(81)},{...base,body:'  '},{...base,color:'red'},{...base,body:'x'.repeat(1601)}])assert.equal(noteInput.safeParse(input).success,false);});
test('reports require a bounded meaningful reason',()=>{assert.equal(reportInput.safeParse({reason:'spam'}).success,false);assert.equal(reportInput.safeParse({reason:'Repeated advertising'}).success,true);assert.equal(reportInput.safeParse({reason:'x'.repeat(501)}).success,false);});
test('writes require the request origin, not a suffix match',()=>{assert.equal(sameOrigin(new Request('https://365.example.com/api/notes',{headers:{origin:'https://365.example.com'}})),true);for(const origin of ['https://365.example.com.evil.test','null','https://evil.test'])assert.equal(sameOrigin(new Request('https://365.example.com/api/notes',{headers:{origin}})),false);assert.equal(sameOrigin(new Request('https://365.example.com/api/notes')),false);});

test('domain changes do not break same-origin writes',()=>{
 const old=process.env.APP_URL;
 try {
  process.env.APP_URL='https://365-days-dusky.vercel.app';
  const url='https://hc365.vercel.app/api/notes';
  for(const method of ['POST','PUT','DELETE']) {
   assert.equal(sameOrigin(new Request(url,{method,headers:{origin:'https://hc365.vercel.app'}})),true);
   assert.equal(sameOrigin(new Request(url,{method,headers:{origin:process.env.APP_URL}})),false);
  }
  assert.equal(sameOrigin(new Request(url,{method:'POST',headers:{origin:'https://evil.test','x-forwarded-host':'evil.test'}})),false);
  delete process.env.APP_URL;
  assert.equal(sameOrigin(new Request(url,{method:'POST',headers:{origin:'https://hc365.vercel.app'}})),true);
 } finally { if(old===undefined)delete process.env.APP_URL;else process.env.APP_URL=old; }
});

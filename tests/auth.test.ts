import {test} from 'node:test';
import assert from 'node:assert/strict';
import {jwtVerify} from 'jose';
import {signSession,isAdmin} from '../lib/auth';
test('sessions bind identity, issuer, audience and expire',async()=>{process.env.SESSION_SECRET='test-only-secret-please-never-use-in-production';const token=await signSession({id:'ident!test',name:'A Hacker'});const {payload}=await jwtVerify(token,new TextEncoder().encode(process.env.SESSION_SECRET),{algorithms:['HS256'],issuer:'365-days',audience:'365-days'});assert.equal(payload.sub,'ident!test');assert.equal(payload.name,'A Hacker');assert.equal(payload.exp!-payload.iat!,604800);await assert.rejects(jwtVerify(token,new TextEncoder().encode('different-secret')));});
test('short session secrets are rejected',async()=>{process.env.SESSION_SECRET='too-short';await assert.rejects(signSession({id:'ident!x',name:'Test'}));});
test('moderator checks use exact identities',()=>{process.env.ADMIN_IDS=' ident!owner, ident!second ';assert.equal(isAdmin('ident!owner'),true);assert.equal(isAdmin('owner'),false);assert.equal(isAdmin(''),false);});

import test from 'node:test';import assert from 'node:assert/strict';import {verticals,plans,master,videoAddons} from '../src/lib/content.mjs';
test('unique valid vertical routes',()=>{assert.equal(new Set(verticals.map(v=>v.slug)).size,verticals.length);for(const v of verticals){assert.match(v.slug,/^[a-z]+(?:-[a-z]+)*$/);for(const k of ['headline','jtbd','cta','sub'])assert.ok(v[k]);assert.ok(v.buyers.length);assert.ok(v.margin>=0&&v.margin<=100);}});
test('mandatory setup and recurring price',()=>{assert.deepEqual(plans.map(p=>[p.setup,p.monthly]),[[995,999],[1495,1499],[2495,2499]]);});
test('public content excludes internal vendor names',()=>{assert.doesNotMatch(JSON.stringify([master,verticals,plans]),/hermes|instantly|sellbird|mystrika|supabase|atomic crm|cloudflare/i);});

test('every service package includes appointment booking',()=>{for(const p of plans)assert.match(p.scope,/appointment booking/i);});

test('optional video production has independent pricing',()=>{assert.equal(videoAddons.find(a=>a.name==='AI video sales presentation').price,1195);assert.equal(videoAddons.length,5);});

test('performance fees and prospect ceilings',()=>{assert.deepEqual(plans.map(p=>[p.appointment,p.capacity]),[[150,250],[125,500],[100,1000]]);});

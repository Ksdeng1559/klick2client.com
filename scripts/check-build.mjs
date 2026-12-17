import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
for(const route of ['', 'ai-lead-generation','roofing','trades','agencies','food-exporters','professional-services']){const html=readFileSync('dist/'+(route?route+'/':'')+'index.html','utf8');for(const value of ['LinkedIn','Google','YouTube','id="intake"','noindex','Actually booked appointments.','Request your appointment booking plan'])assert.ok(html.includes(value),route+': '+value);assert.doesNotMatch(html,/Hermes|Sellbird|Mystrika|Supabase|Atomic CRM|Instantly/i);}
console.log('Seven landing pages verified');

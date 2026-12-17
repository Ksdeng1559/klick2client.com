import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
for(const route of ['', 'ai-lead-generation','roofing','trades','agencies','food-exporters','professional-services']){const html=readFileSync('dist/'+(route?route+'/':'')+'index.html','utf8');for(const value of ['LinkedIn','Google','YouTube','id="intake"','noindex','Actually booked appointments.','Build trust before the sales meeting.','Outbound booking target','Request your appointment booking plan'])assert.ok(html.includes(value),route+': '+value);assert.doesNotMatch(html,/Hermes|Hermoso|Sellbird|Mystrika|Supabase|Atomic CRM|Instantly|FullHouse/i);}
console.log('Seven landing pages verified');

const main=readFileSync('dist/ai-lead-generation/index.html','utf8');for(const s of ['Cold email vs Google Ads vs Facebook Ads','id="booking-economics"','Video-assisted booking rate'])assert.ok(main.includes(s),s);

for(const s of ['id="video-addons"','AI video sales presentation','name="video_addons"','C$1,195','C$2,495','id="booking-policy"','per qualified booked appointment'])assert.ok(main.includes(s),s);

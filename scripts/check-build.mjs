import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
for(const route of ['', 'ai-lead-generation','roofing','trades','agencies','food-exporters','professional-services']){const html=readFileSync('dist/'+(route?route+'/':'')+'index.html','utf8');for(const value of ['LinkedIn','Google','YouTube','id="intake"','noindex','Actually booked appointments.','Build trust before the sales meeting.','Outbound booking target','Request your appointment booking plan'])assert.ok(html.includes(value),route+': '+value);assert.doesNotMatch(html,/Hermes|Hermoso|Sellbird|Mystrika|Supabase|Atomic CRM|Instantly|FullHouse/i);}
console.log('Seven landing pages verified');

const main=readFileSync('dist/ai-lead-generation/index.html','utf8');for(const s of ['Cold email vs Google Ads vs Facebook Ads','id="booking-economics"','Video-assisted booking rate'])assert.ok(main.includes(s),s);

for(const s of ['id="video-addons"','AI video sales presentation','name="video_addons"','C$1,195','C$2,495','id="booking-policy"','per qualified booked appointment'])assert.ok(main.includes(s),s);

const roofing=readFileSync('dist/roofing/index.html','utf8');for(const value of ['Why AI Outperforms Traditional Commercial Roofing Sales','Why_AI_Outperforms_Traditional_Commercial_Roofing_Sales.mp4','id="listen-video"','autoplay','muted'])assert.ok(roofing.includes(value),value);assert.ok(roofing.indexOf('Why_AI_Outperforms_Traditional_Commercial_Roofing_Sales.mp4')<roofing.indexOf('The growth challenge'));assert.ok(!main.includes('Why_AI_Outperforms_Traditional_Commercial_Roofing_Sales.mp4'));

const {PRICE}=await import('../src/lib/assessment.mjs');
// Assessment landing page and privacy notice
const assessment=readFileSync('dist/automation-assessment/index.html','utf8');for(const s of [PRICE,'id="assessment-form"','name="permission"','href="/privacy/"','class="menu"','noindex'])assert.ok(assessment.includes(s),'assessment: '+s);
const privacy=readFileSync('dist/privacy/index.html','utf8');for(const s of ['Privacy notice','noindex','sales@klicksmartai.com'])assert.ok(privacy.includes(s),'privacy: '+s);
console.log('Assessment page and privacy notice verified');

// Trade pages: both headline versions exist, name the price and stay hidden from search engines
const {TRADES}=await import('../src/content/trades.mjs');
for(const {slug,industry} of TRADES)for(const version of ['','b/']){const route='automation-assessment/'+slug+'/'+version;const html=readFileSync('dist/'+route+'index.html','utf8');for(const s of [PRICE,'id="assessment-form"','value="'+industry+'"','made up','href="/privacy/"','id="phone-bar"','noindex'])assert.ok(html.includes(s),route+': '+s);}
console.log('Trade pages verified, two versions each');

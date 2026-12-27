/**
 * Words for the three trade pages: /automation-assessment/roofing/, /hvac/ and /trades/.
 *
 * `headlines.a` leads with the problem and `headlines.b` with the offer. They are the two
 * versions in the conversion test, so nothing else may differ between them.
 * Sample findings are made up and the page says so. Replace them only with real findings
 * a client has agreed to share.
 */
import { PRICE } from '../lib/assessment.mjs';

const LOCALIQ = 'https://localiq.com/blog/home-services-search-advertising-benchmarks/';
const region = 'Greater Vancouver and the Fraser Valley';

export const TRADES = [
  {
    slug: 'roofing',
    industry: 'Roofing',
    title: 'Roofing ad lead check',
    audience: `For roofing companies in ${region}`,
    headlines: {
      a: {
        h1: 'You paid for that roofing lead. Who followed up?',
        lede: `Google and Facebook ads bring in the homeowner. Then the crew is on a roof and the estimate sits. For ${PRICE}, we follow one lead from the ad to the signed estimate and show you what to fix first.`,
      },
      b: {
        h1: `A ${PRICE} check on what happens to your roofing ad leads`,
        lede: 'We follow one lead from your Google or Facebook ad to the signed estimate. You get a short written plan that shows where leads go quiet and what to fix first.',
      },
    },
    findingsIntro: 'Each problem comes with how we know it and the first thing to change.',
    findings: [
      { problem: 'Estimates go out and nobody calls after.', proof: 'You told us', fix: 'Book a call for day 2 and day 7 when the estimate is sent.' },
      { problem: 'The quote form asks nine questions on a phone.', proof: 'We checked', fix: 'Ask for name, phone, address and roof problem. Get the rest on the call.' },
      { problem: 'Leak repairs and full replacements land in one inbox.', proof: 'We checked', fix: 'Ask “repair or replace?” on the form and send each to the right person.' },
    ],
    scale: { text: 'In a study of US search ads, the median roofing lead cost US$228. This check costs less than two of those.', url: LOCALIQ },
    questions: [
      ['What if we get slammed after a storm?', 'Tell us. A storm week is when leads pile up, so it can be the lead path we follow. We look at who gets each lead and what happens when everyone is out.'],
    ],
    closing: 'Pick one lead. We’ll follow it.',
  },
  {
    slug: 'hvac',
    industry: 'HVAC',
    title: 'HVAC ad lead check',
    audience: `For heating and cooling companies in ${region}`,
    headlines: {
      a: {
        h1: 'The ad worked at 9 pm. Who answered it?',
        lede: `A house with no heat won’t wait for your office to open. For ${PRICE}, we follow one lead from your Google or Facebook ad to the booked visit and show you what to fix first.`,
      },
      b: {
        h1: `A ${PRICE} check on what happens to your HVAC ad leads`,
        lede: 'We follow one lead from your Google or Facebook ad to the booked visit. You get a short written plan that shows where leads go quiet and what to fix first.',
      },
    },
    findingsIntro: 'Each problem comes with how we know it and the first thing to change.',
    findings: [
      { problem: 'Forms sent after 5 pm wait until morning.', proof: 'You told us', fix: 'Send a text right away that says when you open and who to call for no heat.' },
      { problem: 'No-heat calls and tune-ups look the same in the inbox.', proof: 'We checked', fix: 'Ask “Is your heat or cooling out right now?” first and flag every yes.' },
      { problem: 'The heat pump ad opens your home page.', proof: 'We checked', fix: 'Send it to a heat pump page with one short form.' },
    ],
    scale: { text: 'In a study of US search ads, the median air conditioning lead cost US$128. This check costs less than three of those.', url: LOCALIQ },
    questions: [
      ['We only get buried in a cold snap or a heat wave. Is it worth it?', 'That is when a slow reply hurts most. We can follow a lead from your last busy week, so you know what to fix before the next one.'],
    ],
    closing: 'Pick one lead. We’ll follow it.',
  },
  {
    slug: 'trades',
    industry: 'Other trade or local service',
    title: 'Ad lead check for trades',
    audience: `For plumbers, electricians and other trades in ${region}`,
    headlines: {
      a: {
        h1: 'You’re on the tools. Who’s answering your ad leads?',
        lede: `Calls, texts, Facebook messages and web forms all land in different places. For ${PRICE}, we follow one lead from your ad to the booked job and show you what to fix first.`,
      },
      b: {
        h1: `A ${PRICE} check on what happens to your ad leads`,
        lede: 'We follow one lead from your Google or Facebook ad to the booked job. You get a short written plan that shows where leads go quiet and what to fix first.',
      },
    },
    findingsIntro: 'Each problem comes with how we know it and the first thing to change.',
    findings: [
      { problem: 'Facebook messages are nobody’s job.', proof: 'You told us', fix: 'Name one person and one time each day to clear them.' },
      { problem: 'Missed calls get no reply unless they leave a message.', proof: 'We checked', fix: 'Text back every missed call and ask what they need.' },
      { problem: 'The ad runs in towns you don’t drive to.', proof: 'You told us', fix: 'List your service area on the page and ask for the town first.' },
    ],
    scale: { text: 'In a study of US search ads, the median plumbing lead cost US$129. This check costs less than three of those.', url: LOCALIQ },
    questions: [
      ['It’s just me and a helper. Is this for us?', 'Yes, if you pay for ads and leads slip by while you work. The first fix may be as small as a text reply. If you don’t need software, the plan will say so.'],
    ],
    closing: 'Pick one lead. We’ll follow it.',
  },
];

/** Questions every trade asks. The trade's own question goes after the first two. */
export const SHARED_QUESTIONS = [
  ['Other companies offer a free audit. Why pay for this?', 'Free audits often come from companies that want to run your ads. This is paid work with a written plan you keep. You can fix things yourself, hire someone else or ask us for a quote.'],
  ['Do you need to get into my ad account?', 'No. You pick one ad, and we follow what a customer sees and what your team does next. We don’t review bids or budgets, and we never need your passwords or customer lists.'],
  ['Will this get me more jobs?', 'We can’t promise that. You’ll know where one lead path breaks and what to fix first. Results depend on your ads, your team and what you change.'],
  ['When do I pay?', 'Not on this page. We reply to set up a call and explain how to pay before any work starts.'],
];

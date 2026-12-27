/**
 * Words for the three trade pages: /automation-assessment/roofing/, /hvac/ and /trades/.
 *
 * `headlines.a` leads with the problem and `headlines.b` with the offer. They are the two
 * versions in the conversion test, so nothing else may differ between them.
 * Voice: write the way you would explain it to an owner across the table. Full sentences,
 * no slogans, and say what we don't know.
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
        h1: 'What happens to a new lead while you’re up on a roof?',
        lede: `Maybe it sits in your email until you’re back on the ground. Maybe the estimate goes out and nobody gets around to calling. We’ll go through one of your ad leads with you, from the ad to the signed estimate, and write down what we’d fix first. It costs ${PRICE}.`,
      },
      b: {
        h1: `We’ll go through one of your roofing leads with you for ${PRICE}`,
        lede: 'You pick a Google or Facebook ad you’re running. We look at what a homeowner sees when they tap it, and you tell us what happened with a recent lead, right up to the signed estimate. Then we write down what we found and what we’d fix first.',
      },
    },
    findings: [
      { problem: 'Estimates go out, but nobody calls to follow up.', proof: 'You told us', fix: 'When you send an estimate, put a call in the calendar for day 2 and day 7.' },
      { problem: 'The quote form has nine questions, which is a lot on a phone.', proof: 'We checked', fix: 'Just ask for their name, phone, address and what’s wrong with the roof. You can get the rest on the call.' },
      { problem: 'Leak repairs and full replacements all go to the same inbox.', proof: 'We checked', fix: 'Ask “repair or replace?” on the form, so each one goes to the right person.' },
    ],
    scale: { text: 'LocaliQ looked at search ads in the US and found a typical roofing lead cost US$228. So this costs less than two leads. Yours may cost more or less than that.', url: LOCALIQ },
    questions: [
      ['We get slammed after a storm. Can you look at that?', 'Yes. Pick a lead from a storm week and we’ll go through that one. We’ll look at who it went to and what happens when everyone’s already out on a job.'],
    ],
  },
  {
    slug: 'hvac',
    industry: 'HVAC',
    title: 'HVAC ad lead check',
    audience: `For heating and cooling companies in ${region}`,
    headlines: {
      a: {
        h1: 'If someone’s heat goes out at 9 pm, who sees their message?',
        lede: `If it waits until morning, they may have found someone else by then. We’ll go through one of your ad leads with you, from the ad to the booked visit, and write down what we’d fix first. It costs ${PRICE}.`,
      },
      b: {
        h1: `We’ll go through one of your HVAC leads with you for ${PRICE}`,
        lede: 'You pick a Google or Facebook ad you’re running. We look at what a homeowner sees when they tap it, and you tell us what happened with a recent lead, right up to the booked visit. Then we write down what we found and what we’d fix first.',
      },
    },
    findings: [
      { problem: 'If someone fills in the form after 5 pm, nobody sees it until morning.', proof: 'You told us', fix: 'Set up a text that goes out right away. It should say when you open and who to call if the heat is out.' },
      { problem: 'You can’t tell a no-heat call from a tune-up in the inbox.', proof: 'We checked', fix: 'Start the form with “Is your heat or cooling out right now?” and call the yeses first.' },
      { problem: 'The heat pump ad takes people to your home page.', proof: 'We checked', fix: 'Send them to a page about heat pumps, with a short form on it.' },
    ],
    scale: { text: 'LocaliQ looked at search ads in the US and found a typical air conditioning lead cost US$128. So this costs less than three leads. Yours may cost more or less than that.', url: LOCALIQ },
    questions: [
      ['We’re only swamped in a cold snap or a heat wave. Is it still worth doing?', 'It could be. We can go through a lead from your last busy week, so you have time to fix things before the next one. If you keep up fine the rest of the year, tell us that too.'],
    ],
  },
  {
    slug: 'trades',
    industry: 'Other trade or local service',
    title: 'Ad lead check for trades',
    audience: `For plumbers, electricians and other trades in ${region}`,
    headlines: {
      a: {
        h1: 'Who gets back to people while you’re on a job?',
        lede: `Some people call. Others text, message you on Facebook or fill in the form on your website, and it’s easy to miss one. We’ll go through one of your ad leads with you, from the ad to the booked job, and write down what we’d fix first. It costs ${PRICE}.`,
      },
      b: {
        h1: `We’ll go through one of your ad leads with you for ${PRICE}`,
        lede: 'You pick a Google or Facebook ad you’re running. We look at what a customer sees when they tap it, and you tell us what happened with a recent lead, right up to the booked job. Then we write down what we found and what we’d fix first.',
      },
    },
    findings: [
      { problem: 'Nobody’s really in charge of the Facebook messages.', proof: 'You told us', fix: 'Pick one person to go through them at the same time every day.' },
      { problem: 'If someone calls and doesn’t leave a message, they don’t hear back.', proof: 'We checked', fix: 'Text every missed call back and ask what they need.' },
      { problem: 'Your ad shows up in towns you don’t work in.', proof: 'You told us', fix: 'Say where you work on the page, and ask what town they’re in first.' },
    ],
    scale: { text: 'LocaliQ looked at search ads in the US and found a typical plumbing lead cost US$129. So this costs less than three leads. Yours may cost more or less than that.', url: LOCALIQ },
    questions: [
      ['It’s just me and a helper. Is this for us?', 'It can be, if you’re paying for ads and missing some of the people who get in touch. The first fix might be as small as an automatic text. If you don’t need any software, we’ll tell you that.'],
    ],
  },
];

/** Questions every trade asks. The trade's own question goes after the first two. */
export const SHARED_QUESTIONS = [
  ['Other companies offer a free audit. Why pay for this?', 'A free audit often comes from a company that hopes to run your ads. With us, you’re paying for the write-up, and it’s yours to keep. You can fix things yourself, get someone else to do it, or ask us for a quote.'],
  ['Do you need to get into my ad account?', 'No. We only need to know which ad to look at, and then we ask you what happens after someone gets in touch. We don’t look at your bids or budget. Please don’t send us passwords or customer lists, because we don’t need them.'],
  ['Will this get me more jobs?', 'We can’t promise that. We can show you where one lead got stuck and what we’d fix first. What happens after that depends on your ads, your team and what you decide to change.'],
  ['When do I pay?', 'Not here. We’ll get back to you to set up a call, and we’ll explain how to pay before we start any work.'],
];

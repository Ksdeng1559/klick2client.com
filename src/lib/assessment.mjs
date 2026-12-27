/**
 * Business rules for a paid assessment request.
 *
 * Shared by the browser form and the server endpoint, so both apply the same
 * limits and produce the same message. The server never trusts the browser: it
 * runs validateRequest() again on whatever it receives.
 */
/** The one place the assessment price is set; the page, form and emails all read it. */
export const PRICE = 'C$399';
export const SALES_EMAIL = 'sales@klicksmartai.com';
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

/** Intake questions follow the Lead Concierge PRD, section 10. */
export const INDUSTRIES = ['Roofing', 'HVAC', 'Other trade or local service'];
export const LEAD_SOURCES = ['Google search or Maps', 'Website', 'Referrals', 'Paid ads', 'Social media', 'Other or not sure'];
export const AD_CHANNELS = ['Google Ads', 'Facebook or Instagram ads', 'Both', 'Not running ads now'];
export const STALL_POINTS = ['Being found online', 'Website or inquiry form', 'Response time', 'Quote follow-up or booking', 'Other or not sure'];

/** One row per form field. `multiline` keeps line breaks; `options` limits the answer to a list. */
export const FIELDS = [
  { key: 'name', label: 'Name', required: true, max: 100 },
  { key: 'business', label: 'Business', required: true, max: 150 },
  { key: 'email', label: 'Email', required: true, max: 254 },
  { key: 'phone', label: 'Phone', required: false, max: 40 },
  { key: 'website', label: 'Website', required: false, max: 300 },
  { key: 'industry', label: 'Industry', required: true, max: 60, options: INDUSTRIES },
  { key: 'location', label: 'Location', required: true, max: 120 },
  { key: 'lead_source', label: 'Main lead source', required: false, max: 60, options: LEAD_SOURCES },
  { key: 'ads', label: 'Ads running now', required: false, max: 60, options: AD_CHANNELS },
  { key: 'stall', label: 'Where inquiries stall', required: true, max: 60, options: STALL_POINTS },
  { key: 'outcome', label: 'Desired outcome', required: false, max: 700, multiline: true },
  { key: 'contact_time', label: 'Best time to reach you', required: false, max: 100 },
];

/** Trim, and remove control characters so input cannot forge extra email lines. */
function clean(value, multiline = false) {
  const text = typeof value === 'string' ? value.replace(/\r\n?/g, '\n') : '';
  const unsafe = multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g;
  return text.replace(unsafe, ' ').trim();
}

/** Owners type "example.com"; accept it and store a full link. Returns null if unusable. */
export function normalizeWebsite(value) {
  if (!value) return '';
  const candidate = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

/**
 * Check and tidy a raw request.
 * @returns {{data: object, errors: Record<string,string>}} errors is empty when valid.
 */
export function validateRequest(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const data = {};
  const errors = {};

  for (const { key, label, required, max, multiline, options } of FIELDS) {
    const value = clean(input[key], multiline);
    if (required && !value) errors[key] = `${label} is required.`;
    else if (value.length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
    else if (value && options && !options.includes(value)) errors[key] = `Choose an option for ${label.toLowerCase()}.`;
    data[key] = value;
  }

  if (!errors.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.';
  }
  const website = normalizeWebsite(data.website);
  if (website === null) errors.website ??= 'Enter a website such as example.com, or leave it blank.';
  else data.website = website;

  // Contact consent is a legal requirement, so only an explicit true counts.
  if (input.permission !== true) errors.permission = 'Please agree to be contacted about this request.';

  // Campaign tags tell sales which ad or post produced the lead.
  for (const key of UTM_KEYS) data[key] = clean(input[key]).slice(0, 100);
  data.page = clean(input.page).slice(0, 200); // Landing path, for source reporting.
  return { data, errors };
}

/**
 * Plain-text message that sales receives, by either delivery route.
 * The email's own date is the lead's timestamp.
 */
export function buildMessage(data) {
  const line = (label, value) => `${label}: ${value || '-'}`;
  return {
    subject: `${PRICE} assessment request: ${data.business}`,
    text: [
      `${PRICE} Lead Flow & Automation Assessment request`,
      '',
      ...FIELDS.map(({ key, label }) => line(label, data[key])),
      '',
      line('Landing page', data.page),
      ...UTM_KEYS.map((key) => line(key, data[key])),
      'Contact permission: this assessment request only, not marketing',
    ].join('\n'),
  };
}

/** Backup route: a pre-filled email the visitor sends themselves. */
export function buildMailto(data) {
  const { subject, text } = buildMessage(data);
  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

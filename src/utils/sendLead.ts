import { trackContactConversion } from './analytics';

const CRM_URL = 'https://aokdjtobqedbwbwvsiwx.supabase.co/functions/v1/api/enquiry';

/** Puts a copy of the enquiry in our CRM. Never blocks or fails the form: the email is still the main delivery. */
export function copyToCrm(fields: Record<string, unknown>) {
  const text = (key: string) => String(fields[key] ?? '').trim();
  const site = text('website');
  void fetch(CRM_URL, {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    // The CRM treats a field called "website" as spam, so the visitor's own site goes in as the business.
    body: JSON.stringify({
      name: text('name'),
      business: site.slice(0, 160),
      phone: text('mobile') || text('phone'),
      email: text('email'),
      service: text('service') || (site ? 'Free video audit' : ''),
      budget: text('budget'),
      message: text('message').slice(0, 3000),
      page: `${window.location.pathname} (${text('_source')})`,
    }),
  }).catch(() => {});
}

/** Sends a lead form. Throws if it was not accepted, so the page can say so instead of showing "thank you". */
export async function sendLead(form: HTMLFormElement) {
  const data = new FormData(form);
  copyToCrm(Object.fromEntries(data));
  const response = await fetch('https://formspree.io/f/xlgpkden', {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
  trackContactConversion();
}

import { trackContactConversion } from './analytics';

/** Sends a lead form. Throws if it was not accepted, so the page can say so instead of showing "thank you". */
export async function sendLead(form: HTMLFormElement) {
  const response = await fetch('https://formspree.io/f/xlgpkden', {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
  trackContactConversion();
}

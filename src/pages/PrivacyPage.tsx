import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: 'What you send us',
    body: (
      <>
        <p>When you fill in a form, we get the details you type. Depending on the form, that can be your name, email, mobile number, website, the service you want and your message.</p>
        <p>We use them to reply to you and prepare your quote. Our forms are delivered by <Out href="https://formspree.io/legal/privacy-policy">Formspree</Out>, which passes them to our email. We also keep a copy in our own private customer list, stored in India with <Out href="https://supabase.com/privacy">Supabase</Out>, so our team can follow up with you.</p>
        <p>If you call, email or message us on WhatsApp, we get your contact details and whatever you share with us there.</p>
      </>
    ),
  },
  {
    heading: 'How we see the website being used',
    body: (
      <>
        <p>We partner with Microsoft Clarity and Microsoft Advertising to capture how you use and interact with our website through behavioral metrics, heatmaps, and session replay to improve and market our products and services.</p>
        <p>Website usage data is captured using first and third-party cookies and other tracking technologies to determine the popularity of products and services and online activity. We also use this information for site optimization, fraud and security purposes, and advertising. For more about how Microsoft collects and uses your data, visit the <Out href="https://www.microsoft.com/privacy/privacystatement">Microsoft Privacy Statement</Out>.</p>
        <p>In plain words: we can watch a replay of clicks, scrolling and pages viewed. Our forms are hidden in these replays, so we don’t see what you type there.</p>
      </>
    ),
  },
  {
    heading: 'Google Ads and other services',
    body: (
      <ul>
        <li><strong>Google Ads and Google Tag Manager</strong> tell us when someone contacts us after clicking one of our ads. Google may use cookies for this. See <Out href="https://policies.google.com/technologies/partner-sites">how Google uses this data</Out>.</li>
        <li><strong>Google Fonts</strong> supplies the lettering on this website, so your browser connects to Google to load it.</li>
        <li><strong>Vercel</strong> hosts this website and handles the technical requests your browser makes, including your IP address.</li>
        <li><strong>Your browser’s storage</strong> remembers that you closed or filled in our pop-up form, so we don’t keep showing it.</li>
      </ul>
    ),
  },
  {
    heading: 'Your choices',
    body: (
      <>
        <p>You can block or delete cookies in your browser settings, and the website will still work.</p>
        <p>You can ask us what details we have about you, or ask us to correct or delete them. Email <a href="mailto:digistellar.in@gmail.com">digistellar.in@gmail.com</a> or use our <Link to="/contact">contact page</Link>.</p>
        <p>If this page changes, we’ll update the date at the top.</p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="pg pg-sky">
      <SEO
        title="Privacy Policy | Digistellar"
        description="What information the Digistellar website collects, why we collect it, which services we use, and how to ask us to correct or delete your details."
        canonical="https://digistellar.in/privacy-policy"
      />
      <header className="pg-hero">
        <h1 className="pg-title">Privacy policy</h1>
        <p>What this website collects, why, and how to ask us to delete it.</p>
        <p className="mt-6">Updated <time dateTime="2026-12-25">25 December 2026</time></p>
      </header>
      <div className="pg-body">
        {sections.map(section => (
          <section key={section.heading} className="pg-section pg-split">
            <h2 className="pg-h2">{section.heading}</h2>
            <div className="pg-text">{section.body}</div>
          </section>
        ))}
      </div>
    </main>
  );
}

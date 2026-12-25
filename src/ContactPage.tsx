import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from './components/SEO';
import { SendError, ServiceOptions } from './components/LeadFormParts';
import { sendLead } from './utils/sendLead';

const contacts = [
  { title: 'Email', value: 'digistellar.in@gmail.com', link: 'mailto:digistellar.in@gmail.com' },
  { title: 'Call', value: '+91 99511 12341', link: 'tel:+919951112341' },
  { title: 'WhatsApp', value: '+91 76848 65330', link: 'https://wa.me/917684865330' },
  { title: 'Visit', value: 'Hyderabad, Telangana', link: 'https://maps.google.com/?q=Hyderabad,Telangana' },
];

export default function ContactPage({ selectedService, setSelectedService }: {
  selectedService: string;
  setSelectedService: (val: string) => void;
}) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setHasFailed(false);
    try {
      await sendLead(e.currentTarget);
      navigate('/thank-you');
    } catch (err) {
      console.error('Contact form submission error:', err);
      setHasFailed(true);
      setIsSubmitting(false);
    }
  };

  return (
    <main id="contact-main" className="hp">
      <SEO
        title="Contact Digistellar | Websites & Marketing, Hyderabad"
        description="Talk to Digistellar in Hyderabad about a website, app, SEO, Google Ads or branding. Call +91 99511 12341, message us on WhatsApp or send the form."
        canonical="https://digistellar.in/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Digistellar",
          "url": "https://digistellar.in/contact",
          "description": "Contact Digistellar for digital marketing services in Hyderabad.",
          "mainEntity": {
            "@type": "ProfessionalService",
            "name": "Digistellar Digital Marketing",
            "telephone": "+91-99511-12341",
            "email": "digistellar.in@gmail.com"
          }
        }}
      />
      <section className="hp-audit hp-top hp-contact">
        <div className="hp-wrap">
          <div className="hp-audit-copy">
            <h1>Let’s talk about your business</h1>
            <p>Fill in the form, or reach us directly.</p>
            <ul className="hp-contacts">
              {contacts.map(item => (
                <li key={item.title}>
                  <span>{item.title}</span>
                  <a href={item.link}>{item.value}</a>
                </li>
              ))}
            </ul>
            <div className="hp-card-links">
              <a className="hp-link" href="https://www.instagram.com/digistellar_in/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="hp-link" href="https://www.linkedin.com/in/digistellar-in-528a57382/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="hp-link" href="https://www.facebook.com/people/DigiStellar/61580498993824/" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>

          <form className="hp-form" data-clarity-mask="true" onSubmit={handleSubmit} action="https://formspree.io/f/xlgpkden" method="POST">
            <h2 className="sr-only">Send us a message</h2>
            <input type="hidden" name="_next" value="https://digistellar.in/thank-you" />
            <input type="hidden" name="_source" value="contact_page" />
            <div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.in" required />
            </div>
            <div>
              <label htmlFor="contact-mobile">Mobile number</label>
              <input id="contact-mobile" name="mobile" type="tel" autoComplete="tel" placeholder="+91" required />
            </div>
            <div>
              <label htmlFor="contact-service">What do you need?</label>
              <select id="contact-service" name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                <ServiceOptions selected={selectedService} />
              </select>
            </div>
            <div>
              <label htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" rows={5} required />
            </div>
            {hasFailed && <SendError />}
            <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'}</button>
          </form>
        </div>
      </section>
    </main>
  );
}

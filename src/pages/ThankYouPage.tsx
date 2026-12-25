import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { trackContactConversion } from '../utils/analytics';

export default function ThankYouPage() {
  useEffect(() => {
    // Fire Google Ads conversion tracking event on mount
    trackContactConversion();
  }, []);

  return (
    <main id="thank-you-main" className="hp">
      <Helmet>
        <title>Thank You | Inquiry Received | Digistellar</title>
        <meta name="description" content="Thank you for contacting Digistellar. We will get back to you shortly." />
        <meta name="robots" content="noindex, nofollow" />
        {/* Event snippet for Contact conversion page */}
        <script type="text/javascript">
          {`if (typeof gtag === 'function') {
            gtag('event', 'conversion', {'send_to': 'AW-17534861381/TugaCOOL6e8cEMWAo6lB'});
          }`}
        </script>
      </Helmet>

      <section className="hp-sun hp-top hp-tall">
        <div className="hp-wrap">
          <h1>Thank you. We’ve got your message.</h1>
          <p className="hp-intro">We’ll look at your details and reply within one business day. Need us sooner? WhatsApp or call.</p>
          <div className="hp-actions">
            <a className="hp-btn hp-btn-solid" href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20just%20submitted%20a%20project%20inquiry%20and%20would%20like%20to%20connect." target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <a className="hp-btn hp-btn-line" href="tel:+919951112341">Call +91 99511 12341</a>
          </div>
          <div className="hp-card-links">
            <Link className="hp-link" to="/">Back to the homepage</Link>
            <Link className="hp-link" to="/portfolio">See our work</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, MessageCircle, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { websitePackages } from '../data/websitePackages';

const url = 'https://digistellar.in/mobile-app-development-company-in-hyderabad';
const name = 'Mobile App Development Company in Hyderabad';
const description = 'Mobile app development in Hyderabad, from ₹1,50,000. Apps for customers, staff and delivery, with a web dashboard. See the three apps we built for Quick Bite.';

const appPackage = websitePackages.find(pkg => pkg.name === 'Mobile App')!;

const screens = [
  { img: 'quick-bite-menu', app: 'Customer app', text: 'Pick a restaurant and order', alt: 'Quick Bite customer app showing a restaurant menu with dishes, prices and an offer' },
  { img: 'quick-bite-cart', app: 'Customer app', text: 'Check the cart and pay', alt: 'Quick Bite customer app showing the cart, an applied offer and the total' },
  { img: 'quick-bite-orders', app: 'Restaurant app', text: 'Accept and cook orders', alt: 'Quick Bite restaurant app showing a new order to accept and one being cooked' },
  { img: 'quick-bite-rider', app: 'Rider app', text: 'Deliver and track pay', alt: 'Quick Bite rider app showing online status, cash in hand and earnings today' },
];

const appTypes = [
  { title: 'Ordering and delivery apps', text: 'Customers order and pay, your team accepts the order, and riders deliver it. This is what we built for Quick Bite.' },
  { title: 'Booking apps', text: 'For clinics, salons, coaching centres and service businesses. Customers pick a time and get a reminder.' },
  { title: 'Shopping apps', text: 'Your products, cart, payments and order updates in an app your regular customers keep on their phone.' },
  { title: 'Staff and field apps', text: 'Give your team one place for jobs, visits, stock or attendance, instead of calls and paper.' },
];

const costDrivers = [
  { title: 'How many apps you need', text: 'One app for customers costs less than separate apps for customers, staff and riders.' },
  { title: 'What the app has to do', text: 'Payments, live tracking, chat and maps each add design, building and testing time.' },
  { title: 'What runs behind it', text: 'Most apps need a web dashboard where you manage orders, users and prices.' },
  { title: 'What it connects to', text: 'Linking the app to your billing, stock or other software takes extra work.' },
];

const steps = [
  { title: '1. Plan', text: 'We agree who will use the app and what the first version must do. You get a written scope and a price.' },
  { title: '2. Design', text: 'You see the screens before we build them, so changes are quick and cheap.' },
  { title: '3. Build and test', text: 'We build the app and its dashboard, and test them on real phones.' },
  { title: '4. Launch', text: 'We help you publish to the app store and fix what your first users find.' },
];

const faqs = [
  { q: 'How much does it cost to develop a mobile app in Hyderabad?', a: 'Our mobile apps start at ₹1,50,000. The final price depends on how many apps you need, what they do and what they connect to. We send a written quote after we understand the project.' },
  { q: 'Do I need a mobile app or a website?', a: 'Start with a website if people need to find you on Google. Choose an app if the same people will use it often, such as regular customers, staff or riders. Many businesses need the website first and the app later.' },
  { q: 'Can you build a food delivery app?', a: 'Yes. We built Quick Bite, a food delivery platform with three Android apps for customers, restaurants and riders, and a web console to run it all.' },
  { q: 'How long does it take to build an app?', a: 'It depends on the features and the number of apps. Your quote includes a timeline, and starting with a smaller first version gets you live sooner.' },
  { q: 'Can I manage the app myself?', a: 'Yes. We build a web dashboard where you can manage orders, users and content without a developer.' },
];

const related = [
  { title: 'Website Design and Development', path: '/website-design-company-in-hyderabad', desc: 'Business websites and online stores, from ₹7,000.' },
  { title: 'All prices', path: '/pricing', desc: 'What websites, apps, SEO and ads cost with us.' },
  { title: 'Digital Marketing Agency in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Bring people to your app or website once it is live.' },
];

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    url,
    description,
    serviceType: 'Mobile App Development',
    provider: {
      '@type': 'ProfessionalService',
      '@id': 'https://digistellar.in/#organization',
      name: 'Digistellar Digital Marketing',
      telephone: '+91-99511-12341',
      email: 'digistellar.in@gmail.com',
    },
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'State', name: 'Telangana' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://digistellar.in/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://digistellar.in/services' },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
];

function ContactLinks() {
  return (
    <>
      <a href="https://wa.me/917684865330" target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn-solid">
        <MessageCircle size={18} /> Discuss your app on WhatsApp
      </a>
      <a href="tel:+919951112341" className="pg-btn pg-btn-line">
        <Phone size={18} /> Call +91 99511 12341
      </a>
    </>
  );
}

export default function MobileAppHyderabadPage({ openContactModal }: { openContactModal: (service?: string) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pg pg-coral">
      <SEO title="Mobile App Development Company in Hyderabad | Digistellar" description={description} canonical={url} schema={schema} />

      <nav aria-label="Breadcrumb" className="pg-crumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/services">Services</Link>
        <span>/</span>
        <span className="font-medium">{name}</span>
      </nav>

      <header className="pg-hero">
        <h1 className="pg-title">{name}</h1>
        <p className="mb-8">
          We design and build mobile apps for businesses in Hyderabad: apps for your customers, your staff or your riders, and the dashboard to run them. Prices start at ₹1,50,000.
        </p>
        <div className="flex flex-wrap items-center gap-4"><ContactLinks /></div>
      </header>

      <main className="pg-body">
        <section className="pg-section">
          <h2 className="pg-h2">Quick Bite: three apps we built</h2>
          <p className="mb-8">
            Quick Bite is a food delivery platform. We built three Android apps, for customers, restaurants and riders, and a web console to run it all.
          </p>
          <div className="hp-phones">
            {screens.map(screen => (
              <figure key={screen.img}>
                <div className="hp-phone">
                  <img src={`/images/home/${screen.img}.webp`} alt={screen.alt} width={640} height={1388} loading="lazy" />
                </div>
                <figcaption><strong>{screen.app}</strong>{screen.text}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8">
            Real app screens, shown with sample restaurants and orders.{' '}
            <Link to="/portfolio/cravio-food-delivery-platform" className="underline underline-offset-4 font-semibold">How we built Quick Bite</Link>
          </p>
        </section>

        <section className="pg-section">
          <h2 className="pg-h2">Apps we can build for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appTypes.map(type => (
              <div key={type.title} className="pg-card">
                <h3 className="pg-h3">{type.title}</h3>
                <p>{type.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pg-section pg-split">
          <h2 className="pg-h2">What mobile app development costs</h2>
          <div className="pg-card pg-card-pick mb-6">
            <h3 className="pg-h3">{appPackage.name}</h3>
            <p className="text-2xl font-bold mb-3">{appPackage.price}</p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              {appPackage.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
            <button type="button" className="pg-btn pg-btn-solid" onClick={() => openContactModal('Web or Mobile App')}>
              Ask for a quote
            </button>
          </div>
          <p className="mb-6">Four things move the price up or down. Our <Link to="/blog/mobile-app-development-cost-in-india" className="underline underline-offset-4 font-semibold">app cost guide</Link> explains them in more detail.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {costDrivers.map(driver => (
              <div key={driver.title} className="pg-card">
                <h3 className="pg-h3">{driver.title}</h3>
                <p>{driver.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pg-section">
          <h2 className="pg-h2">How we build your app</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(step => (
              <div key={step.title} className="pg-card">
                <h3 className="pg-h3">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faqs" className="pg-section">
          <h2 className="pg-h2">Questions about app development</h2>
          {faqs.map((faq, index) => (
            <div key={faq.q} className="pg-faq">
              <button type="button" className="pg-faq-q" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{faq.q}</span>
                {openFaq === index ? <ChevronUp size={20} className="shrink-0" /> : <ChevronDown size={20} className="shrink-0" />}
              </button>
              <div className="pg-faq-a" hidden={openFaq !== index}>{faq.a}</div>
            </div>
          ))}
        </section>

        <section className="pg-section">
          <h2 className="pg-h2">You may also need</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map(item => (
              <Link key={item.path} to={item.path} className="pg-card pg-card-link">
                <h3 className="pg-h3">{item.title}</h3>
                <p className="mb-4">{item.desc}</p>
                <span className="font-semibold inline-flex items-center gap-1">Learn more <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <section className="pg-end">
        <div className="pg-cta pg-cta-end text-center">
          <h2 className="pg-h2">Tell us about your app idea</h2>
          <p className="max-w-2xl mx-auto mb-8">Send us what the app should do and who will use it. We will tell you what it needs and what it will cost.</p>
          <div className="flex flex-wrap items-center justify-center gap-4"><ContactLinks /></div>
        </div>
      </section>
    </div>
  );
}

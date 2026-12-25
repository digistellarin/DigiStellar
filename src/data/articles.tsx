import React from 'react';
import { Link } from 'react-router-dom';
import { websitePackages } from './websitePackages';

export interface Article {
  slug: string;
  tone: 'coral' | 'blue' | 'sky';
  title: string;
  metaTitle: string;
  description: string;
  /** Short answer under the heading, also used on the blog list. */
  intro: string;
  published: string;
  updated: string;
  sections: { heading: string; body: React.ReactNode }[];
  cta: { heading: string; text: string; button: string; service: string };
}

const priceOf = (name: string) => websitePackages.find(pkg => pkg.name === name)!.price;

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const NMC_NOTICE = 'https://nmc.org.in/whats-new/download/1874';

export const articles: Article[] = [
  {
    slug: 'mobile-app-development-cost-in-india',
    tone: 'coral',
    title: 'Mobile app development cost in India',
    metaTitle: 'Mobile App Development Cost in India | Digistellar',
    description: 'What a mobile app costs in India, what moves the price, the fees Google and Apple charge, and how to spend less on your first version.',
    intro: 'Our mobile apps start at ₹1,50,000. The final price depends mostly on how many apps you need and what they have to do. Here is how that works, and what you pay after launch.',
    published: '2026-12-25',
    updated: '2026-12-25',
    sections: [
      {
        heading: 'What we charge',
        body: (
          <>
            <p>These are our own starting prices. Other companies charge less or more, so compare what is included as well as the total.</p>
            <div className="pg-table">
              <table>
                <thead><tr><th>What you need</th><th>Our price</th><th>Good for</th></tr></thead>
                <tbody>
                  <tr><td>Mobile app</td><td>{priceOf('Mobile App')}</td><td>People who will use it often: regular customers, staff or riders</td></tr>
                  <tr><td>Web app</td><td>{priceOf('Web App')}</td><td>Dashboards and tools your team opens in a browser</td></tr>
                  <tr><td>Online store</td><td>{priceOf('Online Store')}</td><td>Selling products online without an app</td></tr>
                </tbody>
              </table>
            </div>
            <p>“From” means the smallest useful version. More apps, more features and more connections to other software all add to it.</p>
          </>
        ),
      },
      {
        heading: 'What makes an app cost more',
        body: (
          <>
            <h3>How many apps there are</h3>
            <p>Many ideas need more than one app. <Link to="/portfolio/cravio-food-delivery-platform">Quick Bite</Link>, a food delivery platform we built, has three Android apps: one for customers, one for restaurants and one for riders. It also has a web console to run everything. A project like that costs more than a single app.</p>
            <img src="/images/home/quick-bite-cover.webp" alt="Quick Bite customer, restaurant and rider apps on phone screens" width={1600} height={900} loading="lazy" className="pg-shot" />
            <h3>What the app has to do</h3>
            <p>Showing information is quick to build. Payments, live tracking, chat, maps and different access for each type of user all take longer, because each one has to be designed, built and tested.</p>
            <h3>What runs behind it</h3>
            <p>An app that takes orders or bookings needs somewhere to store them, and a dashboard where your team can see and manage them. This part is easy to forget when you compare quotes.</p>
            <h3>What it connects to</h3>
            <p>Linking the app to your billing, stock or delivery software depends on how well that software supports it. Tell your developer about these early.</p>
          </>
        ),
      },
      {
        heading: 'Costs after the app is built',
        body: (
          <>
            <ul>
              <li><strong>Google Play:</strong> a <Out href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=en">one-time US$25 registration fee</Out> to publish Android apps.</li>
              <li><strong>Apple App Store:</strong> a <Out href="https://developer.apple.com/programs/">US$99 yearly membership</Out> if you publish on iPhone.</li>
              <li><strong>Hosting:</strong> the server and database your app uses. The cost grows as more people use it.</li>
              <li><strong>Messages and maps:</strong> login codes, SMS and maps are often charged by how much you use them.</li>
              <li><strong>Updates:</strong> phones and app store rules change, so plan some money each year to keep the app working.</li>
            </ul>
            <p>Also plan for time. If you publish from a new personal Google Play account, Google asks you to <Out href="https://support.google.com/googleplay/android-developer/answer/14151465?hl=en">test the app with at least 12 people for 14 days</Out> before you can release it to everyone.</p>
          </>
        ),
      },
      {
        heading: 'How to spend less on your first version',
        body: (
          <ol>
            <li><strong>Start with one group of users.</strong> Build for customers or staff first, and add the other apps once the first one is being used.</li>
            <li><strong>Pick the one job the app must do.</strong> Leave everything else for version two.</li>
            <li><strong>Agree the screens before anyone writes code.</strong> Changing a drawing is much cheaper than changing a finished app.</li>
            <li><strong>Check that you need an app at all.</strong> If people will use it once, a website is cheaper and easier for them to find on Google. See our <Link to="/website-design-cost">website cost guide</Link>.</li>
          </ol>
        ),
      },
      {
        heading: 'What to ask before you accept a quote',
        body: (
          <ul>
            <li>Which apps and which features are included? Is it written down?</li>
            <li>Is the dashboard included, or is it extra?</li>
            <li>Will the app store accounts be in my name?</li>
            <li>Who owns the code when the project ends?</li>
            <li>What happens if something breaks after launch, and what does that cost?</li>
          </ul>
        ),
      },
    ],
    cta: { heading: 'Want a price for your app?', text: 'Tell us who will use it and what it must do. We’ll tell you what it needs and send a written quote.', button: 'Ask for a quote', service: 'Web or Mobile App' },
  },
  {
    slug: 'how-to-add-business-on-google-maps',
    tone: 'blue',
    title: 'How to add your business on Google Maps',
    metaTitle: 'How to Add Your Business on Google Maps | Digistellar',
    description: 'Add your shop, clinic or office to Google Maps for free. The steps, how to pass video verification, and the mistakes that get profiles suspended.',
    intro: 'It’s free. You create a Google Business Profile, prove the business is yours, and it can then appear on Google Maps and Search. Here are the steps, and how to avoid the common mistakes.',
    published: '2026-12-25',
    updated: '2026-12-25',
    sections: [
      {
        heading: 'Before you start',
        body: (
          <>
            <ul>
              <li><strong>Use a Google account the business will keep.</strong> Don’t use an employee’s personal account, or you could lose access when they leave.</li>
              <li><strong>Check if you’re already on Maps.</strong> Search for your business name and city. Google may already have a listing that you can claim.</li>
              <li><strong>Get your details ready:</strong> name, address, phone number, website and opening hours. Write them the same way everywhere.</li>
            </ul>
          </>
        ),
      },
      {
        heading: 'Add your business',
        body: (
          <>
            <ol>
              <li>Go to <Out href="https://business.google.com/add">business.google.com/add</Out> and sign in.</li>
              <li>Choose <strong>Add your business to Google</strong>.</li>
              <li>Enter your business name exactly as it is on your signboard.</li>
              <li>Choose the category closest to your main work. You can add more later.</li>
              <li>Add your address if customers visit you. If you go to them instead, leave the address out and add the areas you serve.</li>
              <li>Add your phone number and website.</li>
              <li>Choose a way to verify, and follow the steps on the screen.</li>
            </ol>
            <p><strong>Already listed?</strong> Open the listing on Google Maps and choose <strong>Claim this business</strong>. If someone else manages it, Google lets you ask them for access. These steps are based on <Out href="https://support.google.com/business/answer/2911778?hl=en">Google’s own guide</Out>, and the buttons may look slightly different on your phone.</p>
          </>
        ),
      },
      {
        heading: 'Pass the verification',
        body: (
          <>
            <p>Google decides which methods you get. It may be a phone call or text, email, post, a live video call or a recorded video. You <Out href="https://support.google.com/business/answer/7107242?hl=en">can’t change the options</Out> it offers you.</p>
            <p>If you get the recorded video, plan it before you start. You record it on your phone from inside your Business Profile, in one go, for at least 30 seconds. For a shop or office, <Out href="https://support.google.com/business/answer/14271705?hl=en">Google wants to see</Out>:</p>
            <ol>
              <li><strong>Where you are:</strong> the street sign, building number or shops next door.</li>
              <li><strong>That the business is real:</strong> your signboard, with the same name as your profile.</li>
              <li><strong>That you run it:</strong> something only staff can do, such as opening the cash counter or a storeroom.</li>
            </ol>
            <p>Don’t show faces, bank details or ID numbers. Google says the review can take up to 5 business days.</p>
            <p>After that, it can take up to 30 days for a new profile to show up regularly in search.</p>
          </>
        ),
      },
      {
        heading: 'Help more people find you',
        body: (
          <>
            <p>Google says local results depend mainly on relevance, distance and how well known you are. You can’t change your distance, but you can work on the other two:</p>
            <ul>
              <li>Fill in every part of the profile, including services and holiday hours.</li>
              <li>Choose specific categories. “Dental clinic” is better than “Health”.</li>
              <li>Add real photos of your shop, team and work.</li>
              <li>Ask happy customers for a review, and reply to the ones you get.</li>
              <li>Link to a website that lists the same services. Our <Link to="/seo-services-in-hyderabad">SEO team in Hyderabad</Link> can help with both.</li>
            </ul>
          </>
        ),
      },
      {
        heading: 'Mistakes to avoid',
        body: (
          <ul>
            <li><strong>Adding keywords to your name.</strong> “Ravi Dental, Best Dentist Hyderabad” is not your business name. <Out href="https://support.google.com/business/answer/3038177?hl=en">Google can suspend the profile</Out> for it.</li>
            <li><strong>Giving something for a review.</strong> Discounts or gifts for reviews are <Out href="https://support.google.com/business/answer/3474122?hl=en">not allowed</Out>.</li>
            <li><strong>Using an address you don’t work from.</strong> Post boxes and rented mailboxes aren’t accepted.</li>
            <li><strong>Making a second profile.</strong> If the first one has a problem, fix that one.</li>
          </ul>
        ),
      },
    ],
    cta: { heading: 'Want us to set it up?', text: 'Google Business Profile setup is part of our Small Business Website and our monthly SEO plans.', button: 'Ask us about it', service: 'SEO & Organic Growth' },
  },
  {
    slug: 'digital-marketing-for-doctors-and-hospitals',
    tone: 'sky',
    title: 'Digital marketing for doctors and hospitals: what the 2026 rules allow',
    metaTitle: 'Digital Marketing for Doctors: 2026 NMC Rules | Digistellar',
    description: 'India’s medical regulator issued new advertising rules on 6 October 2026. What doctors, clinics and hospitals can and can’t put online, in plain words.',
    intro: 'On 6 October 2026, the National Medical Commission (NMC) issued new rules on advertising by doctors and hospitals. Sharing facts is allowed. Asking for patients is not. Here is what that means for your website, Google and social media.',
    published: '2026-12-25',
    updated: '2026-12-25',
    sections: [
      {
        heading: 'The short version',
        body: (
          <>
            <ul>
              <li><strong>Doctors</strong> can’t ask for patients, promote themselves, or hire someone else to market their medical services.</li>
              <li><strong>Hospitals and clinics</strong> can share facts that can be checked, such as departments, facilities, timings and fees.</li>
              <li><strong>Websites, social media, WhatsApp, search ads, influencers and AI content</strong> are all covered.</li>
              <li><strong>The doctor or hospital stays responsible</strong>, even if an agency wrote the post.</li>
            </ul>
            <p>This is our plain summary of the <Out href={NMC_NOTICE}>official NMC notice</Out> (No. R-13014/01/2024-Ethics). It isn’t legal advice. The rules are new, so check with your State Medical Council or a lawyer before you spend money on promotion.</p>
          </>
        ),
      },
      {
        heading: 'What you can’t do',
        body: (
          <ul>
            <li><strong>Use “best doctor”, “No. 1”, “100% success” or “painless”.</strong> Other superiority claims are barred unless they can be independently proved. (8.1 iii, ix)</li>
            <li><strong>Share before-and-after photos or success stories</strong> to promote the practice. (8.1 v)</li>
            <li><strong>Use patient testimonials to promote a doctor on social media.</strong> The patient agreeing does not make it allowed. (3.2, 6.2)</li>
            <li><strong>Buy or manipulate</strong> reviews, ratings, likes or followers. (8.1 xii)</li>
            <li><strong>Use discounts, coupons or free procedures</strong> to bring patients in. (8.1 x)</li>
            <li><strong>Pay an agency for each patient</strong> it brings. (8.1 viii)</li>
            <li><strong>Endorse a medicine, device or product</strong> as a doctor. (8.1 iv)</li>
            <li><strong>Run AI-made promotional campaigns.</strong> Any AI content that is allowed must say it was made with AI. (7.2)</li>
          </ul>
        ),
      },
      {
        heading: 'What you can do',
        body: (
          <>
            <h3>Hospitals and clinics</h3>
            <p>You can publish your name, location, contact details, departments, facilities, equipment, emergency services, accreditation and charges, as long as they are factual and can be checked. (8.3, 9.1)</p>
            <p>A website can also list your doctors with their qualifications, speciality, registration details and availability. The notice treats a list like this, made to inform patients, as different from an advertisement. (9.1)</p>
            <h3>Doctors</h3>
            <p>You can announce that you are starting a practice, changing address, away, or back at work, and you can state your fees. (8.2, 9.3)</p>
            <p>You can teach people about health, as long as it does not promote your practice or ask for patients. (5.1) Posts must show your name, qualifications, registration status and registration number. (3.2)</p>
          </>
        ),
      },
      {
        heading: 'What this means for each channel',
        body: (
          <>
            <h3>Your website</h3>
            <p>This is the safest place to start. Keep it to facts: services, doctors with registration numbers, timings, fees, directions and how to contact you. Remove testimonials, “best in city” lines, offers and before-and-after photos.</p>
            <h3>Google Maps</h3>
            <p>Keep your name, address, phone number, hours and departments correct. Our guide to <Link to="/blog/how-to-add-business-on-google-maps">adding your business on Google Maps</Link> has the steps. Skip its advice on asking for reviews until your State Medical Council confirms what is allowed.</p>
            <h3>Social media</h3>
            <p>Share health education, not promotion. Show the doctor’s registration details, and never show anything that could identify a patient.</p>
            <h3>Paid ads</h3>
            <p>Promotional search and social ads count as advertising under the notice. We suggest that doctors don’t run ads for their own services. Hospitals should get advice first and keep to facts.</p>
          </>
        ),
      },
      {
        heading: 'What happens if you break the rules',
        body: (
          <>
            <p>The State Medical Council can act after sending a notice and hearing the doctor’s side. The steps listed in the notice are:</p>
            <ol>
              <li>First time: a warning and ethics training.</li>
              <li>Second time: censure and a fine.</li>
              <li>Third time: registration suspended for 3 to 6 months.</li>
              <li>Serious cases, such as misleading cure claims: suspension for 6 to 12 months.</li>
              <li>Repeated cases: removal from the register for 1 to 3 years.</li>
            </ol>
            <p>Hospitals are dealt with under the clinical establishment law that applies in their state. (10.1)</p>
          </>
        ),
      },
      {
        heading: 'A quick check for your website',
        body: (
          <ul>
            <li>Does every doctor’s name have qualifications and a registration number next to it?</li>
            <li>Have you removed “best”, “leading”, “No. 1” and success rates you can’t prove?</li>
            <li>Have you removed testimonials, patient photos and before-and-after pictures?</li>
            <li>Are fees shown as plain facts, with no offers?</li>
            <li>Is there anything a patient could be identified from?</li>
          </ul>
        ),
      },
    ],
    cta: { heading: 'Need a clear, factual website?', text: 'We build websites for clinics and hospitals that give patients the facts: departments, doctors, timings, fees and directions.', button: 'Talk to us', service: 'Website Building' },
  },
];

const SERVICES = [
  'SEO & Organic Growth',
  'Paid Advertising',
  'Social Media Management',
  'Website Building',
  'Web or Mobile App',
  'Brand Identity & Design',
  'Content Marketing',
  'Full-Service Partnership',
];

/** Service list. A page can preselect something more specific, such as a package name. */
export function ServiceOptions({ selected }: { selected: string }) {
  return (
    <>
      <option value="">Select a service</option>
      {selected && !SERVICES.includes(selected) && <option>{selected}</option>}
      {SERVICES.map(service => <option key={service}>{service}</option>)}
    </>
  );
}

export function SendError() {
  return (
    <p className="hp-form-error" role="alert">
      That didn’t send. Please try again, or{' '}
      <a href="https://wa.me/917684865330" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
    </p>
  );
}

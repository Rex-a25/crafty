export default function VendorRequirements() {
  const requirements = [
    'Registered business with verifiable CAC documentation',
    'Minimum of 2 years of operational experience in your category',
    'Professional portfolio or catalog demonstrating previous work',
    'Ability to serve events with 50 to 200+ participants',
    'Valid insurance coverage or willingness to obtain before activation',
    'Commitment to Event Craft\'s code of conduct and quality standards',
    'Capacity for timely delivery and professional communication',
  ];

  return (
    <section className="vendor-requirements section-padding" id="requirements">
      <div className="container">
        <div className="requirements-grid">
          <div className="requirements-text">
            <span className="text-eyebrow">Partnership Standards</span>
            <h2 className="title-section">What We Look For.</h2>
            <span className="gold-divider"></span>
            <p className="text-body-large">
              We maintain a curated vendor network to guarantee our clients consistently receive premium-quality service. Our selection process is rigorous but fair—designed to identify partners who share our commitment to corporate excellence.
            </p>
          </div>
          <ul className="requirements-checklist">
            {requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

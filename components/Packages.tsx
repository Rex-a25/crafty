import Link from 'next/link';

export default function Packages() {
  return (
    <section className="packages-section section-padding" id="packages">
      <div className="container">
        <div className="packages-header">
          <span className="text-eyebrow">Bespoke Solutions</span>
          <h2 className="title-section">Service Packages</h2>
          <p className="text-body-large">
            Flexible packages tailored to organizational needs. Pricing scales based on attendee volume. For full options and pricing structures, <Link href="/brochure" style={{ color: 'var(--gold)', textDecoration: 'underline', fontWeight: 600 }}>view our corporate brochure</Link>.
          </p>
        </div>
        <div className="packages-grid">
          {/* Basic */}
          <div className="package-card">
            <h3 className="package-title">Basic</h3>
            <p className="package-price">From ₦1.5M <span>/ 50 Participants</span></p>
            <ul className="package-features">
              <li>Venue booking with corporate decoration</li>
              <li>Multimedia setup (projectors, sound, video conferencing)</li>
              <li>Tea break &amp; lunch catering</li>
              <li>Ushers for guest coordination</li>
            </ul>
          </div>
          {/* Standard */}
          <div className="package-card featured">
            <div className="package-badge">Most Popular</div>
            <h3 className="package-title">Standard</h3>
            <p className="package-price">From ₦3.0M <span>/ 50 Participants</span></p>
            <ul className="package-features">
              <li><strong>All Basic services, plus:</strong></li>
              <li>Souvenirs &amp; branded writing materials</li>
              <li>Team bonding activities &amp; icebreakers</li>
              <li>Enhanced thematic decorations</li>
              <li>Professional ushers with corporate dress code</li>
            </ul>
          </div>
          {/* Premium */}
          <div className="package-card premium">
            <h3 className="package-title">Premium</h3>
            <p className="package-price">From ₦6.0M <span>/ 50 Participants</span></p>
            <ul className="package-features">
              <li><strong>All Standard services, plus:</strong></li>
              <li>Outdoor dinner or retreat setup</li>
              <li>Lodging facilities for multi‑day events</li>
              <li>Entertainment (live band, cultural troupe)</li>
              <li>Luxury floral &amp; customized branding</li>
              <li>Full ushering team with protocol management</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

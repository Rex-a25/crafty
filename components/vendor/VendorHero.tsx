import Link from 'next/link';

export default function VendorHero() {
  return (
    <section className="vendor-hero section-padding">
      <div className="container">
        <div className="vendor-hero-content">
          <span className="text-eyebrow">Partner With Us</span>
          <h1 className="vendor-hero-title">
            Join Nigeria&apos;s Premier Corporate Event Network.
          </h1>
          <p className="vendor-hero-subtitle">
            Event Craft connects elite vendors with high-profile corporate organizations across Nigeria. If you deliver exceptional service in your field, we want you in our ecosystem.
          </p>
          <div className="vendor-hero-actions">
            <Link href="/vendors/register" className="btn-gold">Become a Partner</Link>
            <Link href="/vendors/resources" className="btn-outline-light">View Resources</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

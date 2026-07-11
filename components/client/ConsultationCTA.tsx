import Link from 'next/link';

export default function ConsultationCTA() {
  return (
    <section className="consultation-cta section-padding">
      <div className="container">
        <div className="consultation-cta-inner">
          <span className="text-eyebrow" style={{ color: 'var(--gold)' }}>Ready to Begin?</span>
          <h2 className="title-section">Your Event Starts With a Conversation.</h2>
          <p>
            Our consultation is completely free. Share your requirements and receive a tailored proposal within 48 hours.
          </p>
          <Link href="/consultation/start" className="btn-gold">Start Consultation</Link>
        </div>
      </div>
    </section>
  );
}

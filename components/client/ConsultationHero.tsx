import Link from 'next/link';

export default function ConsultationHero() {
  return (
    <section className="consultation-hero section-padding">
      <div className="container">
        <div className="consultation-hero-inner">
          <span className="text-eyebrow">For Organizations</span>
          <h1 className="consultation-hero-title">
            Let Us Design Your Next<br />Defining Moment.
          </h1>
          <p className="consultation-hero-subtitle">
            From boardroom seminars to large-scale conferences, Event Craft transforms your vision into a flawlessly executed corporate experience. Begin with a guided consultation—our team handles the rest.
          </p>
          <div className="consultation-hero-actions">
            <Link href="/consultation/start" className="btn-primary">Start Consultation</Link>
            <Link href="/brochure" className="btn-outline">View Brochure</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

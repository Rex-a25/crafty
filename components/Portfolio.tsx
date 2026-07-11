import Image from 'next/image';

export default function Portfolio() {
  return (
    <section className="section-padding" id="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <span className="text-eyebrow">Selected Works</span>
          <h2 className="title-section">Execution at Scale</h2>
        </div>
        <div className="portfolio-grid">
          <div className="portfolio-item">
            <div className="portfolio-image-wrapper">
              <Image
                src="/portfolio_summit.jpg"
                alt="Corporate Summit Layout"
                width={700}
                height={420}
                className="portfolio-image"
              />
            </div>
            <div className="portfolio-meta">
              <h3>Corporate Conferencing</h3>
              <p>High-Level Seminars &amp; Forums</p>
            </div>
          </div>
          <div className="portfolio-item" style={{ marginTop: '4rem' }}>
            <div className="portfolio-image-wrapper">
              <Image
                src="/portfolio_dinner.jpg"
                alt="Executive Retreat Setting"
                width={700}
                height={420}
                className="portfolio-image"
              />
            </div>
            <div className="portfolio-meta">
              <h3>Executive Retreats</h3>
              <p>Bespoke Multi-Day Engagements</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


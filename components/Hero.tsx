import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero-section section-padding">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="text-eyebrow">📍 Abuja, Nigeria</span>
            <h1 className="title-display hero-title">The Corporate<br />Standard.</h1>
            <p className="text-body-large">
              Your trusted partner for corporate events in Nigeria. We engineer impeccable experiences with an exclusive focus on organizational excellence.
            </p>
            <div>
              <a href="#contact" className="btn-primary">Initiate Consultation</a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <Image
              src="/hero_event_craft_1783732083597.jpg"
              alt="Luxurious corporate event hall in Abuja"
              width={700}
              height={580}
              className="hero-image"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}


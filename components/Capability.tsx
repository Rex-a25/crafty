import Image from 'next/image';

export default function Capability() {
  return (
    <section className="capability-section section-padding" id="philosophy">
      <div className="container">
        <div className="capability-grid">
          <div className="capability-text">
            <span className="text-eyebrow">Our Philosophy</span>
            <h2 className="title-section">Uncompromising<br />Corporate Focus.</h2>
            <span className="gold-divider"></span>
            <p className="text-body-large">
              Event Craft specializes exclusively in organizational milestones. From high‑stakes executive retreats to large‑scale conferencing, we orchestrate every logistical detail. Backed by a premier vendor network across Nigeria, we deliver seamless protocol management, premium styling, and flawless technical production—allowing your team to focus entirely on the agenda.
            </p>
          </div>
          <div>
            <Image
              src="/capability_detail_1783732266206.jpg"
              alt="Detail of corporate planning portfolio"
              width={700}
              height={520}
              className="capability-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


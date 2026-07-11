import Timeline from '@/components/shared/Timeline';

export default function VendorTimeline() {
  const steps = [
    {
      number: 1,
      title: 'Apply',
      description: 'Submit your application through our online registration portal.',
    },
    {
      number: 2,
      title: 'Review',
      description: 'Our team evaluates your credentials and portfolio within 5–7 business days.',
    },
    {
      number: 3,
      title: 'Onboard',
      description: 'Complete orientation, sign the partnership agreement, and submit required documents.',
    },
    {
      number: 4,
      title: 'Partner',
      description: 'Begin receiving event assignments matched to your expertise and capacity.',
    },
  ];

  return (
    <section className="vendor-timeline section-padding">
      <div className="container">
        <div className="timeline-header">
          <span className="text-eyebrow">How It Works</span>
          <h2 className="title-section">From Application to Partnership.</h2>
          <p className="text-body-large">
            Our streamlined process ensures qualified vendors can begin working with us in as little as two weeks.
          </p>
        </div>
        <Timeline steps={steps} orientation="horizontal" />
      </div>
    </section>
  );
}

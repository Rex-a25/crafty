export default function ConsultationProcess() {
  const steps = [
    {
      number: 1,
      title: 'Consultation',
      description: 'Share your vision, requirements, and organizational goals through our guided form.',
    },
    {
      number: 2,
      title: 'Planning',
      description: 'Our team designs a tailored event strategy aligned with your objectives and budget.',
    },
    {
      number: 3,
      title: 'Proposal',
      description: 'Receive a detailed proposal with venue options, vendor selections, and transparent pricing.',
    },
    {
      number: 4,
      title: 'Execution',
      description: 'We manage every logistical detail—from vendor coordination to on-site protocol management.',
    },
    {
      number: 5,
      title: 'Event Success',
      description: 'Your organization\'s milestone, flawlessly delivered to the highest corporate standard.',
    },
  ];

  return (
    <section className="consultation-process section-padding">
      <div className="container">
        <div className="process-header">
          <span className="text-eyebrow">How It Works</span>
          <h2 className="title-section">From Vision to Execution.</h2>
          <p className="text-body-large">
            Our proven five-step process ensures every corporate event is planned with precision and delivered with excellence.
          </p>
        </div>
        <div className="process-timeline">
          {steps.map((step) => (
            <div className="process-step" key={step.number}>
              <div className="process-number">{step.number}</div>
              <div className="process-step-content">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

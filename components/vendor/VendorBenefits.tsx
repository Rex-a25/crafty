export default function VendorBenefits() {
  const benefits = [
    {
      icon: '📋',
      title: 'Steady Corporate Contracts',
      description: 'Access a consistent pipeline of corporate events from organizations across Nigeria, eliminating the uncertainty of freelance sourcing.',
    },
    {
      icon: '🤝',
      title: 'Premium Client Network',
      description: 'Work with government agencies, NGOs, financial institutions, and multinational organizations at the highest professional level.',
    },
    {
      icon: '📣',
      title: 'Brand Visibility',
      description: 'Gain exposure through Event Craft\'s marketing channels, client referrals, and portfolio features on our corporate platform.',
    },
    {
      icon: '📈',
      title: 'Professional Growth',
      description: 'Participate in vendor training programs, industry workshops, and professional development opportunities curated by our team.',
    },
    {
      icon: '💳',
      title: 'Reliable Payment Terms',
      description: 'Benefit from structured payment schedules with transparent invoicing and guaranteed settlement within agreed timelines.',
    },
    {
      icon: '🛟',
      title: 'Dedicated Support',
      description: 'Access a dedicated vendor relations manager to assist with coordination, logistics, and any operational challenges.',
    },
  ];

  return (
    <section className="vendor-benefits section-padding">
      <div className="container">
        <div className="vendor-benefits-header">
          <span className="text-eyebrow">Why Partner With Us</span>
          <h2 className="title-section">Built for Vendors Who Demand Excellence.</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div className="benefit-card" key={benefit.title}>
              <span className="benefit-icon">{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

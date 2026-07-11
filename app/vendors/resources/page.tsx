'use client';

import ResourceCard from '@/components/shared/ResourceCard';

export default function VendorResourcesPage() {
  const resources = [
    {
      icon: '📑',
      title: 'Vendor Partnership Agreement',
      description:
        'Review the complete terms and conditions of our vendor partnership program, including scope of services, payment terms, and mutual obligations.',
      downloadHref: '/vendor_partnership_agreement.pdf',
      downloadName: 'Vendor_Partnership_Agreement.pdf',
    },
    {
      icon: '📘',
      title: 'Vendor Policy Statement',
      description:
        'Understand our quality standards, communication protocols, operational expectations, and the performance benchmarks we uphold across our network.',
      downloadHref: '/vendor_policy_statement.pdf',
      downloadName: 'Vendor_Policy_Statement.pdf',
    },
    {
      icon: '📜',
      title: 'Vendor Code of Conduct',
      description:
        'Our guidelines for professional behavior, ethics, client interaction standards, and the values that define the Event Craft vendor ecosystem.',
      downloadHref: '/vendor_code_of_conduct.pdf',
      downloadName: 'Vendor_Code_of_Conduct.pdf',
    },
  ];

  return (
    <main>
      <div className="resources-page">
        <div className="container">
          <div className="resources-header">
            <span className="text-eyebrow">Vendor Resources</span>
            <h1 className="title-section">Partnership Documents</h1>
            <p className="text-body-large">
              Review the documents below to understand our partnership framework before or after applying.
            </p>
          </div>
          <div className="resources-grid">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.title}
                icon={resource.icon}
                title={resource.title}
                description={resource.description}
                actionText="Download PDF"
                downloadHref={resource.downloadHref}
                downloadName={resource.downloadName}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

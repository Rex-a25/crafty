import type { Metadata } from 'next';
import SuccessView from '@/components/shared/SuccessView';

export const metadata: Metadata = {
  title: 'Consultation Request Received | Event Craft',
  description: 'Your corporate event planning consultation has been submitted successfully.',
};

export default function ClientConsultationSuccessPage() {
  const steps = [
    'Our event coordinators will review your event brief within 24 hours.',
    'We will draft a bespoke event proposal, decoration concepts, and vendor allocations.',
    'A designated accounts manager will email you a structured proposal draft.',
    'We will schedule an optional review call to adjust parameters and pricing structures.',
  ];

  const actions = [
    { label: 'Return Home', href: '/', className: 'btn-primary' },
    { label: 'View Company Brochure', href: '/brochure', className: 'btn-outline' },
  ];

  return (
    <main>
      <SuccessView
        title="Request Received"
        message="Thank you for sharing your event specifications. Our planning team is already evaluating your requirements and will begin drafting a tailored corporate event proposal."
        stepsTitle="What Happens Next"
        steps={steps}
        actions={actions}
      />
    </main>
  );
}

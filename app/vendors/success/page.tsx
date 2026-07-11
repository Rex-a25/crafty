import type { Metadata } from 'next';
import SuccessView from '@/components/shared/SuccessView';

export const metadata: Metadata = {
  title: 'Application Received | Event Craft',
  description: 'Your vendor partnership application has been submitted successfully.',
};

export default function VendorSuccessPage() {
  const steps = [
    'Our team will review your application within 5–7 business days.',
    'You will receive an email notification at the address you provided.',
    'If approved, we will share onboarding materials and the partnership agreement.',
    'Once documentation is complete, you will be activated in our vendor network.',
  ];

  const actions = [
    { label: 'Return Home', href: '/', className: 'btn-primary' },
    { label: 'View Vendor Resources', href: '/vendors/resources', className: 'btn-outline' },
  ];

  return (
    <main>
      <SuccessView
        title="Application Received"
        message="Thank you for your interest in partnering with Event Craft. Your application has been submitted successfully and is now under review by our vendor relations team."
        stepsTitle="What Happens Next"
        steps={steps}
        actions={actions}
      />
    </main>
  );
}

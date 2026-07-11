import VendorHero from '@/components/vendor/VendorHero';
import VendorBenefits from '@/components/vendor/VendorBenefits';
import VendorRequirements from '@/components/vendor/VendorRequirements';
import VendorTimeline from '@/components/vendor/VendorTimeline';
import VendorFAQ from '@/components/vendor/VendorFAQ';
import Link from 'next/link';

export default function VendorsPage() {
  return (
    <main>
      <VendorHero />
      <VendorBenefits />
      <VendorRequirements />
      <VendorTimeline />
      <VendorFAQ />

      {/* Final CTA */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <span className="text-eyebrow">Ready to Begin?</span>
          <h2 className="title-section" style={{ marginBottom: '1.5rem' }}>Start Your Application Today.</h2>
          <Link href="/vendors/register" className="btn-primary">Become a Partner</Link>
        </div>
      </section>
    </main>
  );
}

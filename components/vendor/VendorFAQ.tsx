import Accordion from '@/components/shared/Accordion';

const faqs = [
  {
    question: 'What types of vendors does Event Craft work with?',
    answer:
      'We partner with vendors across 13 categories including catering, decoration, photography, videography, hotels and venues, multimedia, sound and lighting, branding, printing, entertainment, transportation, protocol, and ushering. If your service supports corporate events, we want to hear from you.',
  },
  {
    question: 'Is there a registration fee to become a partner?',
    answer:
      'No. There is no fee to apply or register as a vendor partner. Our revenue model is based on event-level partnerships, not vendor enrollment charges.',
  },
  {
    question: 'How long does the review process take?',
    answer:
      'Our team reviews each application within 5 to 7 business days. You will receive an email notification with the outcome and any next steps required.',
  },
  {
    question: 'Can I partner with Event Craft if I am based outside Abuja?',
    answer:
      'Absolutely. While our headquarters are in Abuja, we coordinate events across Nigeria. Vendors based in Lagos, Port Harcourt, Kano, Ibadan, and other major cities are welcome to apply.',
  },
  {
    question: 'What happens after my application is approved?',
    answer:
      'Approved vendors proceed to an onboarding phase where you will receive the Vendor Partnership Agreement, complete a brief orientation, and submit any outstanding documentation. After onboarding, you will begin receiving event assignment opportunities.',
  },
  {
    question: 'How are vendors assigned to events?',
    answer:
      'Assignments are based on event requirements, vendor category, geographic availability, past performance, and client preferences. We strive to distribute opportunities fairly across our active vendor network.',
  },
];

export default function VendorFAQ() {
  return (
    <section className="vendor-faq section-padding" id="faq">
      <div className="container">
        <div className="faq-header">
          <span className="text-eyebrow">Common Questions</span>
          <h2 className="title-section">Frequently Asked Questions</h2>
        </div>
        <Accordion items={faqs} />
      </div>
    </section>
  );
}

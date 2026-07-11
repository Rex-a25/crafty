import type { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import '@/app/consultation/clients.css';

export const metadata: Metadata = {
  title: 'Company Brochure | Event Craft',
  description:
    'Download the Event Craft corporate event packages brochure to review catering, multimedia setups, lodging options, and vendor networks.',
};

export default function BrochurePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />
      <main className="flex-1">
        <div className="brochure-page">
          <div className="container">
            <div className="brochure-inner" style={{ gridTemplateColumns: '1fr', gap: '3rem', maxWidth: '800px', margin: '0 auto' }}>
              <div className="brochure-info" style={{ textAlign: 'center', alignItems: 'center', width: '100%' }}>
                <span className="text-eyebrow">Digital Brochure</span>
                <h1 className="title-section">Corporate Event Packages</h1>
                <p className="text-body-large" style={{ maxWidth: '600px', margin: '0 auto 1.5rem' }}>
                  Review our complete corporate brochure catalog online or download the high-resolution cover and layout spreads for offline reading.
                </p>
              </div>

              {/* Spread 1: Covers */}
              <div className="brochure-preview" style={{ padding: '2rem', width: '100%' }}>
                <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid rgba(7,26,61,0.08)', boxShadow: 'var(--shadow-card)' }}>
                  <Image
                    src="/corporate_event_packages_brochure_covers.jpg"
                    alt="Event Craft Brochure Covers"
                    fill
                    style={{ objectFit: 'contain', backgroundColor: 'var(--off-white)' }}
                    priority
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--navy)' }}>Brochure Cover Spreads</h3>
                    <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--mid-grey)' }}>JPEG Image • 171 KB</p>
                  </div>
                  <a
                    href="/corporate_event_packages_brochure_covers.jpg"
                    download="Event_Craft_Brochure_Covers.jpg"
                    className="btn-primary"
                    style={{ textDecoration: 'none', textAlign: 'center', margin: 0 }}
                  >
                    ↓ Download Covers
                  </a>
                </div>
              </div>

              {/* Spread 2: Inside Spread */}
              <div className="brochure-preview" style={{ padding: '2rem', width: '100%' }}>
                <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid rgba(7,26,61,0.08)', boxShadow: 'var(--shadow-card)' }}>
                  <Image
                    src="/corporate_event_packages_brochure_inside.jpg"
                    alt="Event Craft Brochure Inside Panels"
                    fill
                    style={{ objectFit: 'contain', backgroundColor: 'var(--off-white)' }}
                    priority
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--navy)' }}>Brochure Inside Panels</h3>
                    <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--mid-grey)' }}>JPEG Image • 220 KB</p>
                  </div>
                  <a
                    href="/corporate_event_packages_brochure_inside.jpg"
                    download="Event_Craft_Brochure_Inside.jpg"
                    className="btn-primary"
                    style={{ textDecoration: 'none', textAlign: 'center', margin: 0 }}
                  >
                    ↓ Download Inside Spread
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

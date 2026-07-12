"use client";

import Link from 'next/link';

export default function Contact() {
  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="text-eyebrow">Start a Conversation</span>
            <h2 className="title-section contact-title">Ready to design your next defining moment?</h2>
            <p className="text-body-large contact-desc">
              Get in touch with our Abuja headquarters to request a bespoke proposal tailored to your organizational needs.
            </p>
            <div className="contact-details">
              <div className="detail-item">
                <span className="detail-label">Phone</span>
                <a href="tel:+2349133902266" className="detail-link">(+234) 913 390 2266</a>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <a href="mailto:info@eventcraft.ng" className="detail-link">info@eventcraft.ng</a>
              </div>
              <div className="detail-item">
                <span className="detail-label">Headquarters</span>
                <span className="detail-text">Abuja, Nigeria</span>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <div className="contact-brand-card" style={{
              background: 'linear-gradient(135deg, var(--navy) 0%, #061528 100%)',
              border: '1px solid rgba(197, 168, 128, 0.2)',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem 2.5rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2rem',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-10%',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(197,168,128,0.1) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />
              <div style={{
                background: 'white',
                borderRadius: '50%',
                padding: '1.5rem',
                boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--gold)',
                transition: 'transform 0.3s ease',
              }}>
                <img
                  src="/logo.jpg"
                  alt="Event Craft Seal"
                  style={{
                    width: '120px',
                    height: '120px',
                    objectFit: 'contain',
                    borderRadius: '4px'
                  }}
                />
              </div>
              <div>
                <h3 style={{
                  color: 'var(--white)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  letterSpacing: '0.02em'
                }}>
                  Design Your Experience
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  maxWidth: '320px',
                  margin: '0 auto'
                }}>
                  Select your path below to request a bespoke consultation brief or join our partner network.
                </p>
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                gap: '1rem',
                marginTop: '1rem',
                zIndex: 2
              }}>
                <Link href="/consultation/start" className="btn-primary" style={{
                  background: 'var(--gold)',
                  color: 'var(--navy)',
                  display: 'block',
                  textDecoration: 'none',
                  fontWeight: 700,
                  textAlign: 'center',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'all 0.3s ease'
                }}>
                  Request Bespoke Consultation
                </Link>
                <Link href="/vendors/register" style={{
                  background: 'transparent',
                  color: 'var(--white)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  display: 'block',
                  textDecoration: 'none',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'all 0.3s ease'
                }}>
                  Become a Partner Vendor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



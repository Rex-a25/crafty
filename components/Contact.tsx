"use client";
'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', pax: '', details: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your consultation request has been received. Our team will contact you shortly at ${formData.email}.`);
    setFormData({ name: '', email: '', pax: '', details: '' });
  };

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
            <form className="premium-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Organization / Name</label>
                <input type="text" id="name" placeholder="Enter your organization name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Corporate Email</label>
                <input type="email" id="email" placeholder="name@company.com" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="pax">Expected Participants</label>
                <select id="pax" value={formData.pax} onChange={handleChange} required>
                  <option value="">Select participants</option>
                  <option value="50">Up to 50 Participants</option>
                  <option value="100">50 – 100 Participants</option>
                  <option value="200">100 – 200+ Participants</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="details">Event Details</label>
                <textarea id="details" rows={4} placeholder="Tell us about your upcoming event..." value={formData.details} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn-primary btn-submit">Initiate Consultation</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


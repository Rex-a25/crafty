'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormInput, FormTextarea, FormSelect, ChipSelector } from '@/components/shared/FormElements';
import ProgressBar from '@/components/shared/ProgressBar';

const CATEGORIES = [
  'Catering',
  'Decoration',
  'Photography',
  'Videography',
  'Hotels & Venues',
  'Multimedia',
  'Sound & Lighting',
  'Branding & Design',
  'Printing',
  'Entertainment',
  'Transportation',
  'Protocol & Etiquette',
  'Ushering',
];

const AREAS = ['Abuja', 'Lagos', 'Port Harcourt', 'Kano', 'Ibadan', 'Nationwide'];

const STEP_LABELS = ['Business', 'Category', 'Experience', 'Documents', 'Review'];

interface FormData {
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  categories: string[];
  yearsInBusiness: string;
  portfolioLinks: string;
  instagram: string;
  previousClients: string;
  areasServed: string[];
  honeypot: string;
}

const initialFormData: FormData = {
  businessName: '',
  contactPerson: '',
  email: '',
  phone: '',
  address: '',
  website: '',
  categories: [],
  yearsInBusiness: '',
  portfolioLinks: '',
  instagram: '',
  previousClients: '',
  areasServed: [],
  honeypot: '',
};

export default function VendorRegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const router = useRouter();

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCategory = (cat: string) => {
    setFormData((prev) => {
      const arr = prev.categories;
      if (arr.includes(cat)) {
        return { ...prev, categories: arr.filter((v) => v !== cat) };
      }
      return { ...prev, categories: [...arr, cat] };
    });
  };

  const toggleArea = (area: string) => {
    setFormData((prev) => {
      const arr = prev.areasServed;
      if (arr.includes(area)) {
        return { ...prev, areasServed: arr.filter((v) => v !== area) };
      }
      return { ...prev, areasServed: [...arr, area] };
    });
  };

  const next = () => setCurrentStep((s) => Math.min(s + 1, 5));
  const back = () => setCurrentStep((s) => Math.max(s - 1, 1));
  const goToStep = (step: number) => setCurrentStep(step);

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          type: 'vendor',
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        const errorMsg = data.errors && data.errors.length > 0
          ? `Validation error: ${data.errors.join(' | ')}`
          : (data.message || 'Submission failed. Please check your inputs.');
        throw new Error(errorMsg);
      }

      if (data.data?.whatsappUrl) {
        window.location.href = data.data.whatsappUrl;
      } else {
        router.push('/vendors/success');
      }
    } catch (err: any) {
      console.error('Vendor submission error:', err);
      setSubmitError(err.message || 'An error occurred during submission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const yearsOptions = [
    { label: '1 – 2 Years', value: '1-2' },
    { label: '3 – 5 Years', value: '3-5' },
    { label: '6 – 10 Years', value: '6-10' },
    { label: '10+ Years', value: '10+' },
  ];

  return (
    <div className="registration-page">
      <div className="registration-container">
        <div className="registration-header">
          <span className="text-eyebrow">Vendor Registration</span>
          <h1 className="title-section">Partner Application</h1>
          <p>Complete each step to submit your application for review.</p>
        </div>

        {/* Progress Bar */}
        <ProgressBar steps={STEP_LABELS} currentStep={currentStep} />

        {/* Step 1: Business Information */}
        {currentStep === 1 && (
          <div className="c-form-panel">
            <h3>Business Information</h3>
            <p className="c-step-desc">Tell us about your organization.</p>
            <div className="c-form-row">
              <FormInput
                label="Business Name"
                id="businessName"
                placeholder="Your registered business name"
                value={formData.businessName}
                onChange={(val) => updateField('businessName', val)}
                required
              />
              <FormInput
                label="Contact Person"
                id="contactPerson"
                placeholder="Full name"
                value={formData.contactPerson}
                onChange={(val) => updateField('contactPerson', val)}
                required
              />
            </div>
            <div className="c-form-row">
              <FormInput
                label="Email"
                id="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(val) => updateField('email', val)}
                required
              />
              <FormInput
                label="Phone"
                id="phone"
                type="tel"
                placeholder="+234 xxx xxx xxxx"
                value={formData.phone}
                onChange={(val) => updateField('phone', val)}
                required
              />
            </div>
            <div className="c-form-row single">
              <FormTextarea
                label="Business Address"
                id="address"
                rows={2}
                placeholder="Office or operational address"
                value={formData.address}
                onChange={(val) => updateField('address', val)}
                required
              />
            </div>
            <div className="c-form-row single">
              <FormInput
                label="Website (optional)"
                id="website"
                placeholder="https://yourcompany.com"
                value={formData.website}
                onChange={(val) => updateField('website', val)}
              />
            </div>
            <div className="c-form-actions">
              <div />
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 2: Business Category */}
        {currentStep === 2 && (
          <div className="c-form-panel">
            <h3>Business Category</h3>
            <p className="c-step-desc">Select all service categories that apply to your business.</p>
            <ChipSelector
              options={CATEGORIES}
              selected={formData.categories}
              onChange={toggleCategory}
            />
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 3: Experience */}
        {currentStep === 3 && (
          <div className="c-form-panel">
            <h3>Experience &amp; Portfolio</h3>
            <p className="c-step-desc">Help us understand your track record and reach.</p>
            <div className="c-form-row">
              <FormSelect
                label="Years in Business"
                id="yearsInBusiness"
                options={yearsOptions}
                value={formData.yearsInBusiness}
                onChange={(val) => updateField('yearsInBusiness', val)}
                required
              />
              <FormInput
                label="Instagram Handle"
                id="instagram"
                placeholder="@yourbusiness"
                value={formData.instagram}
                onChange={(val) => updateField('instagram', val)}
              />
            </div>
            <div className="c-form-row single">
              <FormTextarea
                label="Portfolio Links"
                id="portfolioLinks"
                rows={3}
                placeholder="Share links to your portfolio, website, or online catalog (one per line)"
                value={formData.portfolioLinks}
                onChange={(val) => updateField('portfolioLinks', val)}
              />
            </div>
            <div className="c-form-row single">
              <FormTextarea
                label="Notable Previous Clients"
                id="previousClients"
                rows={3}
                placeholder="List organizations or events you have previously served"
                value={formData.previousClients}
                onChange={(val) => updateField('previousClients', val)}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-group" style={{ marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--navy)' }}>Areas Served</span>
              </label>
              <ChipSelector
                options={AREAS}
                selected={formData.areasServed}
                onChange={toggleArea}
              />
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 4: Documents (Placeholders) */}
        {currentStep === 4 && (
          <div className="c-form-panel">
            <h3>Documents</h3>
            <p className="c-step-desc">Prepare the following documents. Upload functionality will be available after your application is reviewed.</p>
            <div className="document-uploads">
              <div className="upload-placeholder">
                <span className="upload-icon">📄</span>
                <h4>CAC Certificate</h4>
                <p>Business registration document</p>
                <button type="button" className="upload-btn">Select File</button>
              </div>
              <div className="upload-placeholder">
                <span className="upload-icon">📋</span>
                <h4>Tax Clearance</h4>
                <p>Valid tax clearance certificate</p>
                <button type="button" className="upload-btn">Select File</button>
              </div>
              <div className="upload-placeholder">
                <span className="upload-icon">📁</span>
                <h4>Portfolio / Catalog</h4>
                <p>Service catalog or project samples</p>
                <button type="button" className="upload-btn">Select File</button>
              </div>
              <div className="upload-placeholder">
                <span className="upload-icon">🛡️</span>
                <h4>Insurance Certificate</h4>
                <p>Optional — if applicable</p>
                <button type="button" className="upload-btn">Select File</button>
              </div>
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 5: Review */}
        {currentStep === 5 && (
          <div className="c-form-panel">
            <h3>Review Your Application</h3>
            <p className="c-step-desc">Please verify all information before submitting.</p>
            <div className="c-review-sections">
              {/* Business Information */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Business Information</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(1)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Business Name</span>
                  <span className="c-review-value">{formData.businessName || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Contact Person</span>
                  <span className="c-review-value">{formData.contactPerson || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Email</span>
                  <span className="c-review-value">{formData.email || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Phone</span>
                  <span className="c-review-value">{formData.phone || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Address</span>
                  <span className="c-review-value">{formData.address || '—'}</span>
                </div>
                {formData.website && (
                  <div className="c-review-row">
                    <span className="c-review-label">Website</span>
                    <span className="c-review-value">{formData.website}</span>
                  </div>
                )}
              </div>

              {/* Categories */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Business Category</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(2)}>Edit</button>
                </div>
                <div className="c-review-tags">
                  {formData.categories.length > 0
                    ? formData.categories.map((cat) => (
                        <span className="c-review-tag" key={cat}>{cat}</span>
                      ))
                    : <span className="c-review-value">—</span>
                  }
                </div>
              </div>

              {/* Experience */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Experience &amp; Portfolio</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(3)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Years</span>
                  <span className="c-review-value">
                    {yearsOptions.find((o) => o.value === formData.yearsInBusiness)?.label || '—'}
                  </span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Instagram</span>
                  <span className="c-review-value">{formData.instagram || '—'}</span>
                </div>
                {formData.portfolioLinks && (
                  <div className="c-review-row">
                    <span className="c-review-label">Portfolio</span>
                    <span className="c-review-value" style={{ whiteSpace: 'pre-line' }}>{formData.portfolioLinks}</span>
                  </div>
                )}
                {formData.previousClients && (
                  <div className="c-review-row">
                    <span className="c-review-label">Clients</span>
                    <span className="c-review-value" style={{ whiteSpace: 'pre-line' }}>{formData.previousClients}</span>
                  </div>
                )}
                {formData.areasServed.length > 0 && (
                  <div className="c-review-row">
                    <span className="c-review-label">Areas</span>
                    <div className="c-review-tags">
                      {formData.areasServed.map((area) => (
                        <span className="c-review-tag" key={area}>{area}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Documents */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Documents</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(4)}>Edit</button>
                </div>
                <p style={{ fontSize: '0.9375rem', color: 'var(--mid-grey)' }}>
                  Document upload will be available after initial review.
                </p>
              </div>
            </div>

            {submitError && (
              <div style={{ color: '#e05638', margin: '1.5rem 0 0 0', fontSize: '0.9rem', textAlign: 'center', background: 'rgba(224,86,56,0.1)', padding: '0.75rem', borderRadius: '4px' }}>
                {submitError}
              </div>
            )}

            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button" disabled={submitting}>← Back</button>
              <button className="c-btn-next" onClick={handleSubmit} type="button" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Honeypot field for bot prevention */}
      <input
        type="text"
        name="fax_number"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        value={formData.honeypot}
        onChange={(e) => updateField('honeypot', e.target.value)}
      />
    </div>
  );
}

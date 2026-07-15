'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormInput, FormTextarea, FormSelect, ToggleSwitch, CheckboxCardGrid } from '@/components/shared/FormElements';
import ProgressBar from '@/components/shared/ProgressBar';

const STEP_LABELS = ['Company', 'Event', 'Venue', 'Catering', 'Technical', 'Services', 'Budget', 'Review'];

const EVENT_TYPES = [
  { label: 'Conference', value: 'Conference' },
  { label: 'Seminar', value: 'Seminar' },
  { label: 'Workshop', value: 'Workshop' },
  { label: 'Retreat', value: 'Retreat' },
  { label: 'Summit', value: 'Summit' },
  { label: 'Gala Dinner', value: 'Gala Dinner' },
  { label: 'Team Building', value: 'Team Building' },
  { label: 'Other', value: 'Other' },
];

const DURATIONS = [
  { label: 'Half Day', value: 'Half Day' },
  { label: 'Full Day', value: 'Full Day' },
  { label: '2 Days', value: '2 Days' },
  { label: '3+ Days', value: '3+ Days' },
];

const GUEST_COUNTS = [
  { label: 'Up to 50 Participants', value: '50' },
  { label: '50 – 100 Participants', value: '100' },
  { label: '100 – 200+ Participants', value: '200' },
];

const VENUE_PREFS = [
  { label: 'Indoor Event Centre', value: 'Indoor' },
  { label: 'Outdoor / Open Air', value: 'Outdoor' },
  { label: 'Hybrid (Indoor/Outdoor)', value: 'Hybrid' },
  { label: 'No Preference', value: 'No Preference' },
];

const DECOR_STYLES = [
  { label: 'Minimal Corporate', value: 'Minimal Corporate' },
  { label: 'Branded Thematic', value: 'Branded Thematic' },
  { label: 'Luxury Floral & Styling', value: 'Luxury' },
  { label: 'Custom Requirement', value: 'Custom' },
];

const SEAT_ARRANGEMENTS = [
  { label: 'Theatre Style', value: 'Theatre' },
  { label: 'Boardroom / U-Shape', value: 'Boardroom' },
  { label: 'Banquet Style', value: 'Banquet' },
  { label: 'Classroom Layout', value: 'Classroom' },
  { label: 'Mixed Arrangement', value: 'Mixed' },
];

const TECH_OPTIONS = [
  'Photography',
  'Videography',
  'Projectors & LED Screens',
  'Video Conferencing Setup',
  'Sound & Lighting Systems',
  'Branding & Signage',
  'Souvenirs & Gift Items',
];

const SERVICE_OPTIONS = [
  'Protocol & VIP Transport',
  'Professional Ushering Team',
  'Hotel Accommodation Booking',
  'Entertainment (Live Band/DJ)',
  'Team Building Activities & Games',
];

interface ClientFormData {
  companyName: string;
  department: string;
  contactPerson: string;
  phone: string;
  email: string;
  eventTitle: string;
  eventType: string;
  preferredDate: string;
  duration: string;
  expectedGuests: string;
  venuePreference: string;
  decorStyle: string;
  seatingArrangement: string;
  teaBreak: boolean;
  lunch: boolean;
  dinner: boolean;
  dietaryRequirements: string;
  techRequirements: string[];
  premiumServices: string[];
  selectedPackage: string;
  estimatedBudget: string;
  additionalNotes: string;
  honeypot: string;
}

const initialFormData: ClientFormData = {
  companyName: '',
  department: '',
  contactPerson: '',
  phone: '',
  email: '',
  eventTitle: '',
  eventType: '',
  preferredDate: '',
  duration: '',
  expectedGuests: '',
  venuePreference: '',
  decorStyle: '',
  seatingArrangement: '',
  teaBreak: false,
  lunch: false,
  dinner: false,
  dietaryRequirements: '',
  techRequirements: [],
  premiumServices: [],
  selectedPackage: 'Standard',
  estimatedBudget: '',
  additionalNotes: '',
  honeypot: '',
};

export default function ClientConsultationStartPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ClientFormData>(initialFormData);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const router = useRouter();

  const updateField = (field: keyof ClientFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleTech = (option: string) => {
    setFormData((prev) => {
      const arr = prev.techRequirements;
      if (arr.includes(option)) {
        return { ...prev, techRequirements: arr.filter((v) => v !== option) };
      }
      return { ...prev, techRequirements: [...arr, option] };
    });
  };

  const toggleService = (option: string) => {
    setFormData((prev) => {
      const arr = prev.premiumServices;
      if (arr.includes(option)) {
        return { ...prev, premiumServices: arr.filter((v) => v !== option) };
      }
      return { ...prev, premiumServices: [...arr, option] };
    });
  };

  const next = () => setCurrentStep((s) => Math.min(s + 1, 8));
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
          type: 'client',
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
        router.push('/consultation/success');
      }
    } catch (err: any) {
      console.error('Client submission error:', err);
      setSubmitError(err.message || 'An error occurred during submission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="consultation-form-page">
      <div className="consultation-form-container">
        <div className="consultation-form-header">
          <span className="text-eyebrow">Event Planner</span>
          <h1 className="title-section">Bespoke Consultation</h1>
          <p>Tell us about your upcoming organizational milestone.</p>
        </div>

        {/* Progress Bar */}
        <ProgressBar steps={STEP_LABELS} currentStep={currentStep} />

        {/* Step 1: Company Information */}
        {currentStep === 1 && (
          <div className="c-form-panel">
            <h3>Company Profile</h3>
            <p className="c-step-desc">Who should we contact regarding this event proposal?</p>
            <div className="c-form-row">
              <FormInput
                label="Company Name"
                id="companyName"
                placeholder="Enterprise or Organization"
                value={formData.companyName}
                onChange={(val) => updateField('companyName', val)}
                required
              />
              <FormInput
                label="Department"
                id="department"
                placeholder="e.g. HR, Marketing, Board"
                value={formData.department}
                onChange={(val) => updateField('department', val)}
                required
              />
            </div>
            <div className="c-form-row">
              <FormInput
                label="Contact Person"
                id="contactPerson"
                placeholder="Full name & title"
                value={formData.contactPerson}
                onChange={(val) => updateField('contactPerson', val)}
                required
              />
              <FormInput
                label="Phone Number"
                id="phone"
                type="tel"
                placeholder="+234 xxx xxx xxxx"
                value={formData.phone}
                onChange={(val) => updateField('phone', val)}
                required
              />
            </div>
            <div className="c-form-row single">
              <FormInput
                label="Corporate Email"
                id="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(val) => updateField('email', val)}
                required
              />
            </div>
            <div className="c-form-actions">
              <div />
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 2: Event Details */}
        {currentStep === 2 && (
          <div className="c-form-panel">
            <h3>Event Information</h3>
            <p className="c-step-desc">What kind of corporate experience are we planning?</p>
            <div className="c-form-row single">
              <FormInput
                label="Event Title"
                id="eventTitle"
                placeholder="e.g. Annual Strategic Board Retreat 2026"
                value={formData.eventTitle}
                onChange={(val) => updateField('eventTitle', val)}
                required
              />
            </div>
            <div className="c-form-row">
              <FormSelect
                label="Event Type"
                id="eventType"
                options={EVENT_TYPES}
                value={formData.eventType}
                onChange={(val) => updateField('eventType', val)}
                required
              />
              <FormInput
                label="Preferred Date"
                id="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={(val) => updateField('preferredDate', val)}
                required
              />
            </div>
            <div className="c-form-row">
              <FormSelect
                label="Duration"
                id="duration"
                options={DURATIONS}
                value={formData.duration}
                onChange={(val) => updateField('duration', val)}
                required
              />
              <FormSelect
                label="Expected Guests"
                id="expectedGuests"
                options={GUEST_COUNTS}
                value={formData.expectedGuests}
                onChange={(val) => updateField('expectedGuests', val)}
                required
              />
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 3: Venue & Setup */}
        {currentStep === 3 && (
          <div className="c-form-panel">
            <h3>Venue &amp; Setup</h3>
            <p className="c-step-desc">Establish styling choices and seating layout guidelines.</p>
            <div className="c-form-row single">
              <FormSelect
                label="Venue Type Preference"
                id="venuePreference"
                options={VENUE_PREFS}
                value={formData.venuePreference}
                onChange={(val) => updateField('venuePreference', val)}
                required
              />
            </div>
            <div className="c-form-row">
              <FormSelect
                label="Decoration Style"
                id="decorStyle"
                options={DECOR_STYLES}
                value={formData.decorStyle}
                onChange={(val) => updateField('decorStyle', val)}
                required
              />
              <FormSelect
                label="Seating Arrangement"
                id="seatingArrangement"
                options={SEAT_ARRANGEMENTS}
                value={formData.seatingArrangement}
                onChange={(val) => updateField('seatingArrangement', val)}
                required
              />
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 4: Catering Program */}
        {currentStep === 4 && (
          <div className="c-form-panel">
            <h3>Catering Program</h3>
            <p className="c-step-desc">Indicate which meals are required for the event scheduling.</p>
            <div className="toggle-group" style={{ marginBottom: '1.5rem' }}>
              <ToggleSwitch
                label="Tea Break &amp; Coffee Service"
                checked={formData.teaBreak}
                onChange={(val) => updateField('teaBreak', val)}
              />
              <ToggleSwitch
                label="Corporate Buffet Lunch"
                checked={formData.lunch}
                onChange={(val) => updateField('lunch', val)}
              />
              <ToggleSwitch
                label="Gala Dinner Service"
                checked={formData.dinner}
                onChange={(val) => updateField('dinner', val)}
              />
            </div>
            <div className="c-form-row single">
              <FormTextarea
                label="Dietary Requirements &amp; Restrictions"
                id="dietaryRequirements"
                rows={2}
                placeholder="e.g. Vegetarian, Halal, Allergies (optional)"
                value={formData.dietaryRequirements}
                onChange={(val) => updateField('dietaryRequirements', val)}
              />
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 5: Technical Essentials */}
        {currentStep === 5 && (
          <div className="c-form-panel">
            <h3>Technical Requirements</h3>
            <p className="c-step-desc">Select all required multimedia and physical event elements.</p>
            <CheckboxCardGrid
              options={TECH_OPTIONS}
              selected={formData.techRequirements}
              onChange={toggleTech}
            />
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 6: Support Staff & Premium Services */}
        {currentStep === 6 && (
          <div className="c-form-panel">
            <h3>Premium Services</h3>
            <p className="c-step-desc">Indicate auxiliary services required to serve your delegation.</p>
            <CheckboxCardGrid
              options={SERVICE_OPTIONS}
              selected={formData.premiumServices}
              onChange={toggleService}
            />
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 7: Budgeting & Package */}
        {currentStep === 7 && (
          <div className="c-form-panel">
            <h3>Budget &amp; Target Package</h3>
            <p className="c-step-desc">Establish pricing frameworks and share additional specifications.</p>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-group" style={{ marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--navy)' }}>Target Package</span>
              </label>
              <div className="package-selector">
                <div
                  className={`package-option ${formData.selectedPackage === 'Basic' ? 'selected' : ''}`}
                  onClick={() => updateField('selectedPackage', 'Basic')}
                >
                  <span className="package-option-name">Basic</span>
                  <span className="package-option-price">From ₦1.5M</span>
                </div>
                <div
                  className={`package-option ${formData.selectedPackage === 'Standard' ? 'selected' : ''}`}
                  onClick={() => updateField('selectedPackage', 'Standard')}
                >
                  <span className="package-option-tag">Featured</span>
                  <span className="package-option-name">Standard</span>
                  <span className="package-option-price">From ₦3.0M</span>
                </div>
                <div
                  className={`package-option ${formData.selectedPackage === 'Premium' ? 'selected' : ''}`}
                  onClick={() => updateField('selectedPackage', 'Premium')}
                >
                  <span className="package-option-name">Premium</span>
                  <span className="package-option-price">From ₦6.0M</span>
                </div>
              </div>
            </div>

            <div className="c-form-row single">
              <FormInput
                label="Estimated Overall Budget (optional)"
                id="estimatedBudget"
                placeholder="e.g. ₦5,000,000"
                value={formData.estimatedBudget}
                onChange={(val) => updateField('estimatedBudget', val)}
              />
            </div>
            <div className="c-form-row single">
              <FormTextarea
                label="Additional Notes / Vendor Preferences"
                id="additionalNotes"
                rows={3}
                placeholder="Detail any specific audio/visual setups, particular venue preferences, or structural timeline targets."
                value={formData.additionalNotes}
                onChange={(val) => updateField('additionalNotes', val)}
              />
            </div>
            <div className="c-form-actions">
              <button className="c-btn-back" onClick={back} type="button">← Back</button>
              <button className="c-btn-next" onClick={next} type="button">Continue</button>
            </div>
          </div>
        )}

        {/* Step 8: Review & Submit */}
        {currentStep === 8 && (
          <div className="c-form-panel">
            <h3>Review Consultation Brief</h3>
            <p className="c-step-desc">Confirm your requirements before submitting the planning request.</p>
            <div className="c-review-sections">
              {/* Company Information */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Company Profile</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(1)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Company Name</span>
                  <span className="c-review-value">{formData.companyName || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Department</span>
                  <span className="c-review-value">{formData.department || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Contact Person</span>
                  <span className="c-review-value">{formData.contactPerson || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Phone</span>
                  <span className="c-review-value">{formData.phone || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Corporate Email</span>
                  <span className="c-review-value">{formData.email || '—'}</span>
                </div>
              </div>

              {/* Event Information */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Event Details</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(2)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Event Title</span>
                  <span className="c-review-value">{formData.eventTitle || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Event Type</span>
                  <span className="c-review-value">{formData.eventType || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Preferred Date</span>
                  <span className="c-review-value">{formData.preferredDate || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Duration</span>
                  <span className="c-review-value">{formData.duration || '—'}</span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Guests</span>
                  <span className="c-review-value">
                    {GUEST_COUNTS.find((o) => o.value === formData.expectedGuests)?.label || '—'}
                  </span>
                </div>
              </div>

              {/* Venue & Style */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Venue &amp; Setup</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(3)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Venue Pref</span>
                  <span className="c-review-value">
                    {VENUE_PREFS.find((o) => o.value === formData.venuePreference)?.label || '—'}
                  </span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Decoration</span>
                  <span className="c-review-value">
                    {DECOR_STYLES.find((o) => o.value === formData.decorStyle)?.label || '—'}
                  </span>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Seating</span>
                  <span className="c-review-value">
                    {SEAT_ARRANGEMENTS.find((o) => o.value === formData.seatingArrangement)?.label || '—'}
                  </span>
                </div>
              </div>

              {/* Catering */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Catering Program</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(4)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Meal Services</span>
                  <div className="c-review-tags">
                    {formData.teaBreak && <span className="c-review-tag">Tea Break &amp; Coffee</span>}
                    {formData.lunch && <span className="c-review-tag">Corporate Lunch</span>}
                    {formData.dinner && <span className="c-review-tag">Gala Dinner</span>}
                    {!formData.teaBreak && !formData.lunch && !formData.dinner && <span className="c-review-value">No catering selected</span>}
                  </div>
                </div>
                {formData.dietaryRequirements && (
                  <div className="c-review-row">
                    <span className="c-review-label">Dietary</span>
                    <span className="c-review-value">{formData.dietaryRequirements}</span>
                  </div>
                )}
              </div>

              {/* Technical / Premium Checklist */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Technical &amp; Support Services</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(5)}>Edit</button>
                </div>
                {formData.techRequirements.length > 0 && (
                  <div className="c-review-row">
                    <span className="c-review-label">Technical</span>
                    <div className="c-review-tags">
                      {formData.techRequirements.map((tech) => (
                        <span className="c-review-tag" key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                )}
                {formData.premiumServices.length > 0 && (
                  <div className="c-review-row">
                    <span className="c-review-label">Premium</span>
                    <div className="c-review-tags">
                      {formData.premiumServices.map((srv) => (
                        <span className="c-review-tag" key={srv}>{srv}</span>
                      ))}
                    </div>
                  </div>
                )}
                {formData.techRequirements.length === 0 && formData.premiumServices.length === 0 && (
                  <p style={{ fontSize: '0.9375rem', color: 'var(--mid-grey)' }}>No additional services selected</p>
                )}
              </div>

              {/* Target Package & Notes */}
              <div className="c-review-section">
                <div className="c-review-header">
                  <h4>Budget &amp; Package Choice</h4>
                  <button className="c-review-edit" type="button" onClick={() => goToStep(7)}>Edit</button>
                </div>
                <div className="c-review-row">
                  <span className="c-review-label">Selected Package</span>
                  <span className="c-review-value">{formData.selectedPackage}</span>
                </div>
                {formData.estimatedBudget && (
                  <div className="c-review-row">
                    <span className="c-review-label">Target Budget</span>
                    <span className="c-review-value">{formData.estimatedBudget}</span>
                  </div>
                )}
                {formData.additionalNotes && (
                  <div className="c-review-row">
                    <span className="c-review-label">Special Notes</span>
                    <span className="c-review-value" style={{ whiteSpace: 'pre-line' }}>{formData.additionalNotes}</span>
                  </div>
                )}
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
                {submitting ? 'Submitting...' : 'Submit Consultation'}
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

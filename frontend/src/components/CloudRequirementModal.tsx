import React, { useState, useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import './CloudRequirementModal.css';
import { apiUrl } from '../utils/api';
import {
  TurnstileWidget,
  getTurnstileSiteKey,
  type TurnstileWidgetHandle,
} from './TurnstileWidget';

// Brand Logos
import sentrLogo from '../assets/logo.webp';
import awsLogo from '../assets/cloud solutions/aws.webp';
import azureLogo from '../assets/cloud solutions/azure-clean.webp';
import gcpLogo from '../assets/alliance logo/googlecloud-horiz.webp';

interface CloudRequirementModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlatform?: string;
}

export const CloudRequirementModal: React.FC<CloudRequirementModalProps> = ({
  isOpen,
  onClose,
  initialPlatform = '',
}) => {
  const [activeSection, setActiveSection] = useState<number>(1);
  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const lenis = useLenis();

  const [formData, setFormData] = useState({
    // Section 1: Company & Contact Details
    company: '',
    contact_person: '',
    designation: '',
    email: '',
    phone: '',
    industry: '',

    // Section 2: Cloud Services Requirement
    services: '',
    cloud_provider: initialPlatform || '',
    infrastructure: '',
    workload: '',

    // Section 3: Technical Requirements
    users: '',
    servers: '',
    os: '',
    storage: '',
    migration: '',

    // Section 4: Backup, Security & Commercial
    backup: '',
    security: '',
    availability: '',
    region: '',
    timeline: '',
    budget: '',
    remarks: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  // Sync initialPlatform if prop changes
  useEffect(() => {
    if (initialPlatform) {
      setFormData((prev) => ({
        ...prev,
        cloud_provider: initialPlatform,
      }));
    }
  }, [initialPlatform]);

  // Handle ESC key press & scroll locking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, lenis]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep1 = (): boolean => {
    if (!formData.company.trim()) {
      setErrorMessage('Please enter your Company Name.');
      return false;
    }
    if (!formData.contact_person.trim()) {
      setErrorMessage('Please enter the Contact Person name.');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please enter a valid Business Email.');
      return false;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your Contact Number.');
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const validateStep2 = (): boolean => {
    if (!formData.services.trim()) {
      setErrorMessage('Please select a Required Cloud Service.');
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const isSec1Complete = Boolean(
    formData.company.trim() &&
    formData.contact_person.trim() &&
    formData.email.trim() &&
    formData.phone.trim()
  );

  const isSec2Complete = Boolean(formData.services.trim());

  const goToSection = (targetStep: number) => {
    if (activeSection === 1 && targetStep > 1 && !validateStep1()) return;
    if (activeSection === 2 && targetStep > 2 && !validateStep2()) return;
    setErrorMessage(null);
    setActiveSection(targetStep);
    if (modalContainerRef.current) {
      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = (targetStep: number) => {
    if (activeSection === 1 && !validateStep1()) return;
    if (activeSection === 2 && !validateStep2()) return;
    setErrorMessage(null);
    setActiveSection(targetStep);
    if (modalContainerRef.current) {
      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = (targetStep: number) => {
    setErrorMessage(null);
    setActiveSection(targetStep);
    if (modalContainerRef.current) {
      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // If user presses enter on an earlier step, advance to next step
    if (activeSection < 4) {
      handleNext(activeSection + 1);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    // Validate required fields
    if (
      !formData.company.trim() ||
      !formData.contact_person.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setActiveSection(1);
      setErrorMessage('Please complete all required fields in Company & Contact Details.');
      setIsSubmitting(false);
      return;
    }

    if (!formData.services.trim()) {
      setActiveSection(2);
      setErrorMessage('Please select a Required Cloud Service.');
      setIsSubmitting(false);
      return;
    }

    if (getTurnstileSiteKey() && !turnstileToken) {
      setErrorMessage('Please complete the security verification before submitting.');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(apiUrl('/api/cloud-enquiries/'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error ||
            (errorData.details
              ? Object.values(errorData.details).flat().join(' ')
              : 'Failed to submit enquiry. Please try again.')
        );
      }

      setIsSuccess(true);
    } catch (err: any) {
      // If server endpoint has an issue, still fallback cleanly so user is informed
      setErrorMessage(
        err.message || 'Something went wrong while submitting. Please check your network connection.'
      );
    } finally {
      setIsSubmitting(false);
      turnstileRef.current?.reset();
      setTurnstileToken('');
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    setActiveSection(1);
    turnstileRef.current?.reset();
    setTurnstileToken('');
    setFormData({
      company: '',
      contact_person: '',
      designation: '',
      email: '',
      phone: '',
      industry: '',
      services: '',
      cloud_provider: initialPlatform || '',
      infrastructure: '',
      workload: '',
      users: '',
      servers: '',
      os: '',
      storage: '',
      migration: '',
      backup: '',
      security: '',
      availability: '',
      region: '',
      timeline: '',
      budget: '',
      remarks: '',
    });
    onClose();
  };

  return (
    <div
      className="cloud-modal-overlay"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cloud-modal-title"
    >
      <div className="cloud-modal-container" ref={modalContainerRef} data-lenis-prevent>
        {/* Close Button */}
        <button
          type="button"
          className="cloud-modal__close-btn"
          onClick={onClose}
          aria-label="Close form"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {isSuccess ? (
          /* Success Screen */
          <div className="cloud-modal__success">
            <div className="cloud-modal__success-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="cloud-modal__success-title">Enquiry Submitted Successfully!</h2>
            <p className="cloud-modal__success-desc">
              Thank you, <strong>{formData.contact_person}</strong>. Our certified cloud architects at Sentr AI will review your requirements for <strong>{formData.company}</strong> and contact you within 1 business day.
            </p>
            <div className="cloud-modal__success-summary">
              <div className="cloud-modal__success-row">
                <span>Selected Platform:</span>
                <strong>{formData.cloud_provider || 'Consultation Required'}</strong>
              </div>
              <div className="cloud-modal__success-row">
                <span>Service Category:</span>
                <strong>{formData.services || 'Cloud Solutions'}</strong>
              </div>
              <div className="cloud-modal__success-row">
                <span>Confirmation Sent To:</span>
                <strong>{formData.email}</strong>
              </div>
            </div>
            <button type="button" className="cloud-modal__submit-btn" onClick={handleReset}>
              Close &amp; Return to Page
            </button>
          </div>
        ) : (
          /* Form Screen */
          <div className="cloud-form">
            {/* Top Partner Logos Bar */}
            <div className="cloud-modal__brand-strip">
              <div className="cloud-modal__sentr-wrap">
                <img src={sentrLogo} alt="Sentr AI" className="cloud-modal__sentr-logo" />
              </div>

              <div className="cloud-modal__partners-wrap">
                <span className="cloud-modal__partners-badge">Cloud Ecosystem</span>
                <div className="cloud-modal__partners-logos">
                  <div className="cloud-modal__partner-logo-item cloud-modal__partner-logo-item--aws" title="Amazon Web Services">
                    <img src={awsLogo} alt="AWS" className="cloud-modal__partner-img cloud-modal__partner-img--aws" />
                  </div>
                  <div className="cloud-modal__partner-logo-item cloud-modal__partner-logo-item--azure" title="Microsoft Azure">
                    <img src={azureLogo} alt="Microsoft Azure" className="cloud-modal__partner-img cloud-modal__partner-img--azure" />
                  </div>
                  <div className="cloud-modal__partner-logo-item cloud-modal__partner-logo-item--gcp" title="Google Cloud Platform">
                    <img src={gcpLogo} alt="Google Cloud" className="cloud-modal__partner-img cloud-modal__partner-img--gcp" />
                  </div>
                </div>
              </div>
            </div>

            {/* Header Titles */}
            <div className="cloud-modal__header">
              <span className="cloud-modal__corp-tag">SENTR AI PRIVATE LIMITED</span>
              <h2 id="cloud-modal-title" className="cloud-modal__title">
                Cloud Services Requirement Form
              </h2>
              <p className="intro">
                Tell us about your cloud infrastructure requirements. Complete the 4 quick steps below and our cloud experts will prepare a custom proposal.
              </p>
            </div>

            {/* 4 Section Navigation Tabs */}
            <div className="cloud-modal__sections-nav" role="tablist">
              <button
                type="button"
                className={`cloud-modal__nav-pill ${activeSection === 1 ? 'cloud-modal__nav-pill--active' : ''} ${isSec1Complete && activeSection !== 1 ? 'cloud-modal__nav-pill--completed' : ''}`}
                onClick={() => goToSection(1)}
                role="tab"
                aria-selected={activeSection === 1}
              >
                <span className="cloud-modal__nav-num">
                  {isSec1Complete && activeSection !== 1 ? '✓' : '1'}
                </span>
                <span>Company &amp; Contact</span>
              </button>
              <button
                type="button"
                className={`cloud-modal__nav-pill ${activeSection === 2 ? 'cloud-modal__nav-pill--active' : ''} ${isSec2Complete && activeSection !== 2 ? 'cloud-modal__nav-pill--completed' : ''}`}
                onClick={() => goToSection(2)}
                role="tab"
                aria-selected={activeSection === 2}
              >
                <span className="cloud-modal__nav-num">
                  {isSec2Complete && activeSection !== 2 ? '✓' : '2'}
                </span>
                <span>Cloud Services</span>
              </button>
              <button
                type="button"
                className={`cloud-modal__nav-pill ${activeSection === 3 ? 'cloud-modal__nav-pill--active' : ''}`}
                onClick={() => goToSection(3)}
                role="tab"
                aria-selected={activeSection === 3}
              >
                <span className="cloud-modal__nav-num">3</span>
                <span>Technical Specs</span>
              </button>
              <button
                type="button"
                className={`cloud-modal__nav-pill ${activeSection === 4 ? 'cloud-modal__nav-pill--active' : ''}`}
                onClick={() => goToSection(4)}
                role="tab"
                aria-selected={activeSection === 4}
              >
                <span className="cloud-modal__nav-num">4</span>
                <span>Security &amp; Project</span>
              </button>
            </div>

            {errorMessage && (
              <div className="cloud-modal__error-banner" role="alert">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* SECTION 1: Company & Contact Details */}
              {activeSection === 1 && (
                <div id="cloud-sec-1" className="cloud-modal__section-block">
                  <div className="cloud-modal__sec-header">
                    <span className="cloud-modal__step-badge">Step 1 of 4</span>
                    <h3 className="cloud-modal__sec-heading">
                      <span className="cloud-modal__sec-num">1</span>
                      Company &amp; Contact Details
                    </h3>
                  </div>

                  <div className="grid">
                    <div className="field">
                      <label htmlFor="cloud-company">
                        Company Name <span className="required">*</span>
                      </label>
                      <input
                        id="cloud-company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Acme Enterprises Ltd."
                        required
                        autoFocus
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-contact-person">
                        Contact Person <span className="required">*</span>
                      </label>
                      <input
                        id="cloud-contact-person"
                        name="contact_person"
                        value={formData.contact_person}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-designation">Designation</label>
                      <input
                        id="cloud-designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder="e.g. CTO / IT Director / Head of Infra"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-email">
                        Business Email <span className="required">*</span>
                      </label>
                      <input
                        id="cloud-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. j.doe@company.com"
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-phone">
                        Contact Number <span className="required">*</span>
                      </label>
                      <input
                        id="cloud-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-industry">Industry</label>
                      <select id="cloud-industry" name="industry" value={formData.industry} onChange={handleChange}>
                        <option value="">Select Industry</option>
                        <option>IT &amp; ITES</option>
                        <option>Healthcare</option>
                        <option>Manufacturing</option>
                        <option>Education</option>
                        <option>Finance &amp; Banking</option>
                        <option>Retail &amp; E-commerce</option>
                        <option>Government</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <TurnstileWidget
                    ref={turnstileRef}
                    action="cloud_enquiry"
                    onTokenChange={setTurnstileToken}
                  />

                  <div className="cloud-modal__step-actions">
                    <div />
                    <button
                      type="button"
                      className="cloud-modal__btn-next"
                      onClick={() => handleNext(2)}
                    >
                      <span>Next: Cloud Services</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* SECTION 2: Cloud Services Requirement */}
              {activeSection === 2 && (
                <div id="cloud-sec-2" className="cloud-modal__section-block">
                  <div className="cloud-modal__sec-header">
                    <span className="cloud-modal__step-badge">Step 2 of 4</span>
                    <h3 className="cloud-modal__sec-heading">
                      <span className="cloud-modal__sec-num">2</span>
                      Cloud Services Requirement
                    </h3>
                  </div>

                  <div className="field">
                    <label htmlFor="cloud-services">
                      Required Services <span className="required">*</span>
                    </label>
                    <select id="cloud-services" name="services" value={formData.services} onChange={handleChange} required autoFocus>
                      <option value="">Select Service</option>
                      <option>Cloud Infrastructure (IaaS)</option>
                      <option>Cloud Hosting &amp; Virtual Machines</option>
                      <option>Cloud Migration</option>
                      <option>Cloud Storage</option>
                      <option>Cloud Backup &amp; Disaster Recovery</option>
                      <option>Cloud Security</option>
                      <option>Cloud Database</option>
                      <option>Managed Cloud Services</option>
                      <option>Microsoft 365</option>
                      <option>Complete Cloud Solution</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="grid">
                    <div className="field">
                      <label htmlFor="cloud-provider">Preferred Cloud Platform</label>
                      <select
                        id="cloud-provider"
                        name="cloud_provider"
                        value={formData.cloud_provider}
                        onChange={handleChange}
                      >
                        <option value="">Select Platform</option>
                        <option value="AWS">AWS</option>
                        <option value="Microsoft Azure">Microsoft Azure</option>
                        <option value="Google Cloud (GCP)">Google Cloud (GCP)</option>
                        <option value="Private Cloud">Private Cloud</option>
                        <option value="Hybrid Cloud">Hybrid Cloud</option>
                        <option value="Not Sure – Need Consultation">Not Sure – Need Consultation</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-infrastructure">Current Infrastructure</label>
                      <select
                        id="cloud-infrastructure"
                        name="infrastructure"
                        value={formData.infrastructure}
                        onChange={handleChange}
                      >
                        <option value="">Select Setup</option>
                        <option>On-Premises Servers</option>
                        <option>VMware / Hyper-V</option>
                        <option>Already Using Cloud</option>
                        <option>Hybrid Infrastructure</option>
                        <option>New Setup</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="cloud-workload">Business Application / Workload Details</label>
                    <textarea
                      id="cloud-workload"
                      name="workload"
                      value={formData.workload}
                      onChange={handleChange}
                      placeholder="ERP, SAP, Tally, Website, Database, Email Server, File Server, etc."
                    />
                  </div>

                  <TurnstileWidget
                    ref={turnstileRef}
                    action="cloud_enquiry"
                    onTokenChange={setTurnstileToken}
                  />

                  <div className="cloud-modal__step-actions">
                    <button
                      type="button"
                      className="cloud-modal__btn-back"
                      onClick={() => handleBack(1)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                      </svg>
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      className="cloud-modal__btn-next"
                      onClick={() => handleNext(3)}
                    >
                      <span>Next: Technical Specs</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* SECTION 3: Technical Requirements */}
              {activeSection === 3 && (
                <div id="cloud-sec-3" className="cloud-modal__section-block">
                  <div className="cloud-modal__sec-header">
                    <span className="cloud-modal__step-badge">Step 3 of 4</span>
                    <h3 className="cloud-modal__sec-heading">
                      <span className="cloud-modal__sec-num">3</span>
                      Technical Requirements
                    </h3>
                  </div>

                  <div className="grid">
                    <div className="field">
                      <label htmlFor="cloud-users">Number of Users</label>
                      <input
                        id="cloud-users"
                        type="number"
                        name="users"
                        min="1"
                        value={formData.users}
                        onChange={handleChange}
                        placeholder="e.g. 50"
                        autoFocus
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-servers">Number of Servers / VMs</label>
                      <input
                        id="cloud-servers"
                        type="number"
                        name="servers"
                        min="0"
                        value={formData.servers}
                        onChange={handleChange}
                        placeholder="e.g. 5"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-os">Operating System</label>
                      <select id="cloud-os" name="os" value={formData.os} onChange={handleChange}>
                        <option value="">Select OS</option>
                        <option>Windows Server</option>
                        <option>Linux</option>
                        <option>Both Windows &amp; Linux</option>
                        <option>Not Sure</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-storage">Required Storage</label>
                      <select id="cloud-storage" name="storage" value={formData.storage} onChange={handleChange}>
                        <option value="">Select Storage</option>
                        <option>Below 500 GB</option>
                        <option>500 GB – 1 TB</option>
                        <option>1 TB – 5 TB</option>
                        <option>5 TB – 10 TB</option>
                        <option>10 TB – 50 TB</option>
                        <option>Above 50 TB</option>
                        <option>Not Sure</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="cloud-migration">Migration Requirement</label>
                    <select id="cloud-migration" name="migration" value={formData.migration} onChange={handleChange}>
                      <option value="">Select Requirement</option>
                      <option>On-Premises to Cloud</option>
                      <option>Cloud to Cloud</option>
                      <option>New Cloud Deployment</option>
                      <option>Application / Database Migration</option>
                      <option>No Migration Required</option>
                      <option>Not Sure</option>
                    </select>
                  </div>

                  <TurnstileWidget
                    ref={turnstileRef}
                    action="cloud_enquiry"
                    onTokenChange={setTurnstileToken}
                  />

                  <div className="cloud-modal__step-actions">
                    <button
                      type="button"
                      className="cloud-modal__btn-back"
                      onClick={() => handleBack(2)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                      </svg>
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      className="cloud-modal__btn-next"
                      onClick={() => handleNext(4)}
                    >
                      <span>Next: Security &amp; Project</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* SECTION 4: Backup, Security & Project Details */}
              {activeSection === 4 && (
                <div id="cloud-sec-4" className="cloud-modal__section-block">
                  <div className="cloud-modal__sec-header">
                    <span className="cloud-modal__step-badge">Step 4 of 4</span>
                    <h3 className="cloud-modal__sec-heading">
                      <span className="cloud-modal__sec-num">4</span>
                      Backup, Security &amp; Project Details
                    </h3>
                  </div>

                  <div className="grid">
                    <div className="field">
                      <label htmlFor="cloud-backup">Backup Requirement</label>
                      <select id="cloud-backup" name="backup" value={formData.backup} onChange={handleChange} autoFocus>
                        <option value="">Select Requirement</option>
                        <option>Daily Backup</option>
                        <option>Weekly Backup</option>
                        <option>Real-Time Replication</option>
                        <option>Disaster Recovery</option>
                        <option>Backup + DR</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-security">Security Requirement</label>
                      <select id="cloud-security" name="security" value={formData.security} onChange={handleChange}>
                        <option value="">Select Requirement</option>
                        <option>Firewall &amp; Network Security</option>
                        <option>Endpoint Protection / EDR</option>
                        <option>IAM &amp; MFA</option>
                        <option>Encryption &amp; Compliance</option>
                        <option>Complete Cloud Security</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-availability">Availability Requirement</label>
                      <select id="cloud-availability" name="availability" value={formData.availability} onChange={handleChange}>
                        <option value="">Select Availability</option>
                        <option>Business Hours</option>
                        <option>24x7 Support</option>
                        <option>99.9% Uptime</option>
                        <option>99.99% Uptime</option>
                        <option>Not Sure</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-region">Preferred Data Centre Region</label>
                      <select id="cloud-region" name="region" value={formData.region} onChange={handleChange}>
                        <option value="">Select Region</option>
                        <option>India – Mumbai</option>
                        <option>India – Hyderabad</option>
                        <option>India – Delhi NCR</option>
                        <option>Outside India</option>
                        <option>No Preference</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-timeline">Expected Project Timeline</label>
                      <select id="cloud-timeline" name="timeline" value={formData.timeline} onChange={handleChange}>
                        <option value="">Select Timeline</option>
                        <option>Immediate</option>
                        <option>Within 15 Days</option>
                        <option>Within 1 Month</option>
                        <option>1–3 Months</option>
                        <option>Future Planning</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="cloud-budget">Estimated Budget (INR)</label>
                      <select id="cloud-budget" name="budget" value={formData.budget} onChange={handleChange}>
                        <option value="">Select Budget</option>
                        <option>Below ₹10,000 / Month</option>
                        <option>₹10,000 – ₹25,000 / Month</option>
                        <option>₹25,000 – ₹50,000 / Month</option>
                        <option>₹50,000 – ₹1 Lakh / Month</option>
                        <option>₹1 Lakh – ₹5 Lakh / Month</option>
                        <option>Above ₹5 Lakh / Month</option>
                        <option>Not Decided</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="cloud-remarks">Additional Requirements / Remarks</label>
                    <textarea
                      id="cloud-remarks"
                      name="remarks"
                      value={formData.remarks}
                      onChange={handleChange}
                      placeholder="Please describe any additional requirements, special compliance, or software licenses..."
                    />
                  </div>

                  <TurnstileWidget
                    ref={turnstileRef}
                    action="cloud_enquiry"
                    onTokenChange={setTurnstileToken}
                  />

                  <div className="cloud-modal__step-actions">
                    <button
                      type="button"
                      className="cloud-modal__btn-back"
                      onClick={() => handleBack(3)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                      </svg>
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="cloud-modal__submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="cloud-modal__submit-loading">
                          <svg className="cloud-modal__spinner" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          </svg>
                          Submitting Requirement...
                        </span>
                      ) : (
                        <span>Submit Cloud Enquiry →</span>
                      )}
                    </button>
                  </div>

                  <p className="cloud-modal__footer-note">
                    Our team will contact you to discuss your cloud requirements.
                  </p>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

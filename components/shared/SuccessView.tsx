import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface SuccessAction {
  label: string;
  href: string;
  className: string;
}

interface SuccessViewProps {
  title: string;
  message: string;
  stepsTitle: string;
  steps: string[];
  actions: SuccessAction[];
}

export default function SuccessView({
  title,
  message,
  stepsTitle,
  steps,
  actions,
}: SuccessViewProps) {
  return (
    <div className="success-page">
      <div className="success-content">
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
          <Image
            src="/logo.jpg"
            alt="Event Craft Logo"
            width={160}
            height={48}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        <div className="success-checkmark" />
        <h1>{title}</h1>
        <p className="success-message">{message}</p>
        <div className="success-steps">
          <h3>{stepsTitle}</h3>
          <ul>
            {steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ul>
        </div>
        <div className="success-actions">
          {actions.map((act) => (
            <Link key={act.label} href={act.href} className={act.className}>
              {act.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

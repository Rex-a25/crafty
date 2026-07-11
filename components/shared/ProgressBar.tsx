import React from 'react';

interface ProgressBarProps {
  steps: string[];
  currentStep: number;
}

export default function ProgressBar({ steps, currentStep }: ProgressBarProps) {
  return (
    <div className="consultation-progress">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        let className = 'c-progress-step';
        if (stepNum === currentStep) className += ' active';
        if (stepNum < currentStep) className += ' completed';
        return (
          <div className={className} key={label}>
            <div className="c-progress-dot">
              {stepNum < currentStep ? '✓' : stepNum}
            </div>
            <span className="c-progress-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

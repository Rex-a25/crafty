import React from 'react';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface TimelineProps {
  steps: Step[];
  orientation?: 'horizontal' | 'vertical';
}

export default function Timeline({ steps, orientation = 'vertical' }: TimelineProps) {
  const containerClass = orientation === 'horizontal' ? 'timeline-steps' : 'process-timeline';
  const stepClass = orientation === 'horizontal' ? 'timeline-step' : 'process-step';
  const numberClass = orientation === 'horizontal' ? 'timeline-number' : 'process-number';
  const contentClass = orientation === 'horizontal' ? '' : 'process-step-content';

  return (
    <div className={containerClass}>
      {steps.map((step) => (
        <div className={stepClass} key={step.number}>
          <div className={numberClass}>{step.number}</div>
          <div className={contentClass}>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

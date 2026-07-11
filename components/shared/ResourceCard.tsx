import React from 'react';

interface ResourceCardProps {
  icon: string;
  title: string;
  description: string;
  actionText: string;
  onAction?: () => void;
  downloadHref?: string;
  downloadName?: string;
}

export default function ResourceCard({
  icon,
  title,
  description,
  actionText,
  onAction,
  downloadHref,
  downloadName,
}: ResourceCardProps) {
  const isLink = !!downloadHref;

  const btnContent = (
    <>
      <span style={{ marginRight: '0.25rem' }}>↓</span> {actionText}
    </>
  );

  return (
    <div className="resource-card">
      <span className="resource-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      {isLink ? (
        <a
          href={downloadHref}
          download={downloadName || true}
          className="resource-download-btn"
          style={{ textDecoration: 'none', textAlign: 'center' }}
        >
          {btnContent}
        </a>
      ) : (
        <button type="button" className="resource-download-btn" onClick={onAction}>
          {btnContent}
        </button>
      )}
    </div>
  );
}

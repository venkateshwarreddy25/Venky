import React from 'react';
import './SectionDivider.css';

export default function SectionDivider({ color = 'var(--accent)' }) {
  return (
    <div className="section-divider">
      <div className="section-divider__line" />
      <div className="section-divider__dot" style={{ background: color }} />
      <div className="section-divider__line" />
    </div>
  );
}

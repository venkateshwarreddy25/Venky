import React, { useState, useEffect } from 'react';
import './PageLoader.css';

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 900);
    const t2 = setTimeout(() => setHide(true), 1300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hide) return null;

  return (
    <div className={`page-loader${done ? ' page-loader--done' : ''}`}>
      <div className="page-loader__inner">
        <div className="page-loader__mark">V</div>
        <div className="page-loader__bar">
          <div className="page-loader__fill" />
        </div>
      </div>
    </div>
  );
}

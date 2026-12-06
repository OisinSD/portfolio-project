import { useState } from 'react';

function BrandLogo({ logoUrl, label, className, fallback = false }) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    if (!fallback) return null;
    return (
      <span className={`${className} brand-logo-fallback`} aria-hidden="true">
        {label.trim().charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <span className={className} aria-hidden="true">
      <img
        src={logoUrl}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

export default BrandLogo;

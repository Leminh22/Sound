'use client';

export function Icon({ name, className = '' }) {
  return <i aria-hidden="true" className={`fas fa-${name} ${className}`} />;
}

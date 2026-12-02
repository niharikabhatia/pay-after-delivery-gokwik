import React, { useState } from 'react';
import { UpiAppId } from '../types';

export const GOKWIK_LOGO_PATH = '/assets/aistudio/Screenshot_2026-12-02_at_2.12.55_PM_6c2a4587.png';

export const GoKwikBadge: React.FC<{
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ variant = 'light', compact = false, size }) => {
  const [imgError, setImgError] = useState(false);

  const resolvedSize = size ?? (compact ? 'sm' : 'md');
  const heightClass =
    resolvedSize === 'lg'
      ? 'h-7'
      : resolvedSize === 'md'
      ? 'h-6'
      : 'h-[18px]';

  if (imgError) {
    const textColor = variant === 'dark' ? 'text-white' : 'text-[#000428]';
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
        <span className={`font-bold tracking-tight ${compact ? 'text-xs' : 'text-sm'} ${textColor}`}>
          Go<span className="text-[#004B8D]">Kwik</span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center shrink-0 ${
        variant === 'dark' ? 'bg-white rounded-md px-2 py-0.5' : ''
      }`}
    >
      <img
        src={GOKWIK_LOGO_PATH}
        alt="GoKwik"
        onError={() => setImgError(true)}
        className={`${heightClass} w-auto object-contain select-none ${
          variant === 'light' ? 'mix-blend-multiply' : ''
        }`}
      />
    </span>
  );
};

export const UpiAppIcon: React.FC<{ appId: UpiAppId }> = ({ appId }) => {
  if (appId === 'gpay') {
    return (
      <div className="w-10 h-10 rounded-lg bg-white border border-[#E7EAF0] flex items-center justify-center shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.88h5.38a4.6 4.6 0 01-2 3.02v2.51h3.23c1.89-1.74 2.99-4.3 2.99-7.36z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.23-2.51c-.9.6-2.04.96-3.39.96-2.6 0-4.81-1.76-5.6-4.12H3.06v2.59A9.99 9.99 0 0012 22z"
            fill="#34A853"
          />
          <path
            d="M6.4 13.92A6.01 6.01 0 016.09 12c0-.66.11-1.31.31-1.92V7.49H3.06A9.99 9.99 0 002 12c0 1.61.39 3.14 1.06 4.51l3.34-2.59z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2a9.99 9.99 0 00-8.94 5.49l3.34 2.59c.79-2.36 3-4.12 5.6-4.12z"
            fill="#EA4335"
          />
        </svg>
      </div>
    );
  }

  if (appId === 'phonepe') {
    return (
      <div className="w-10 h-10 rounded-lg bg-[#5F259F] flex items-center justify-center shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M16.5 7.5H13V5.5C13 4.67 12.33 4 11.5 4H10V7.5H7.5V9.5H10V14.5C10 17.26 12.01 19.5 14.5 19.5C15.42 19.5 16.28 19.2 17 18.68V16.2C16.45 16.72 15.77 17 15 17C13.62 17 12.5 15.88 12.5 14.5V9.5H16.5V7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-10 h-10 rounded-lg bg-[#002970] flex items-center justify-center shrink-0">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 10.5H8.5C9.6 10.5 10.5 11.4 10.5 12.5C10.5 13.6 9.6 14.5 8.5 14.5H6.5V17H5V10.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M12.5 10.5H15.5C17.16 10.5 18.5 11.84 18.5 13.5C18.5 15.16 17.16 16.5 15.5 16.5H14V17H12.5V10.5Z"
          fill="#00BAF2"
        />
        <rect x="6.5" y="12" width="2.2" height="1" rx="0.5" fill="#002970" />
        <rect x="14" y="12" width="2.5" height="3" rx="1.2" fill="#002970" />
      </svg>
    </div>
  );
};

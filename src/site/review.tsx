import React from 'react';

// Sections that are not in the approved Content Review (Dec 16, 2026) are kept, with their exact design, but shown
// only on the internal /unapproved-sections page until Auvia approves them. Each page renders in one of two modes:
// "live" (the real page, without unapproved sections) or "unapproved" (only the unapproved sections).
export type ReviewMode = 'live' | 'unapproved';
export const ReviewModeContext = React.createContext<ReviewMode>('live');
export const useReviewMode = () => React.useContext(ReviewModeContext);

/** Approved content: shown on the live page only. `first` keeps the page's first-section styling in place. */
export function Live({ children, first }: { children: React.ReactNode; first?: boolean }) {
  const mode = useReviewMode();
  if (mode === 'live') return <>{children}</>;
  return first ? <section hidden aria-hidden="true" /> : null;
}

/** Not approved yet: shown only on /unapproved-sections. */
export function Unapproved({ children }: { children: React.ReactNode; name?: string }) {
  return useReviewMode() === 'unapproved' ? <>{children}</> : null;
}

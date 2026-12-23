import React from 'react';

/**
 * Open/close panel whose text is always in the page, so Google, AI assistants and readers without JavaScript get it.
 * While closed it is hidden from sight, keyboards and screen readers.
 */
export function Collapse({ open, children, className = '', ...rest }: { open: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={`collapse-panel ${open ? 'is-open' : ''} ${className}`}><div>{children}</div></div>;
}

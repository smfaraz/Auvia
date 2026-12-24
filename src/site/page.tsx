import React from 'react';

type PageModule = Record<string, unknown>;
export type PageComponent = React.FC & { preload: () => Promise<void> };

/**
 * A page whose code is downloaded only when it is needed. Once preload() has finished the page renders straight away,
 * which lets the build write its full HTML and lets the browser take that HTML over without redrawing it.
 */
export function page(load: () => Promise<PageModule>, name: string): PageComponent {
  let ready: React.ComponentType | null = null;
  const preload = async () => { ready ??= (await load())[name] as React.ComponentType; };
  const Lazy = React.lazy(async () => { await preload(); return { default: ready! }; });
  const Page = () => {
    // Chosen once per visit to the page, so it is never swapped (and redrawn) while on screen.
    const [View] = React.useState<React.ComponentType>(() => ready ?? Lazy);
    return <View />;
  };
  return Object.assign(Page, { preload });
}

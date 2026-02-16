'use client';

import React, { useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

/**
 * Styled Components Registry for Next.js App Router
 * 
 * This component handles server-side rendering of styled-components styles
 * and prevents hydration mismatches between server and client.
 * 
 * @see https://nextjs.org/docs/app/building-your-application/styling/css-in-js
 */
export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  // Create stylesheet instance once on mount
  const [styledComponentsStyleSheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement();
    styledComponentsStyleSheet.instance.clearTag();
    // suppressHydrationWarning prevents style tag mismatches
    return <div suppressHydrationWarning>{styles}</div>;
  });

  // Client-side: render children directly
  if (typeof window !== 'undefined') return <>{children}</>;

  // Server-side: wrap children with StyleSheetManager
  return (
    <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>
      {children}
    </StyleSheetManager>
  );
}

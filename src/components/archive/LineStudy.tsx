'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

/** The Hairline figure, a self-contained page, framed in the site's current theme. */
export function LineStudy() {
  const { resolvedTheme } = useTheme();
  const [theme, setTheme] = useState('light');
  useEffect(() => { if (resolvedTheme) setTheme(resolvedTheme); }, [resolvedTheme]);
  return (
    <iframe
      key={theme}
      src={`/hairline/seal.html?theme=${theme}`}
      title="Line drawing of the can and dispenser: bring the pointer to the dispenser to seat the can and open the valve"
      loading="lazy"
    />
  );
}

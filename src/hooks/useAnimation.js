import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isDancing, setIsDancing] = useState(false);

  const toggle = useCallback(() => {
    setIsDancing(prev => !prev);
  }, []);

  const start = useCallback(() => setIsDancing(true), []);
  const stop = useCallback(() => setIsDancing(false), []);

  return { isDancing, toggle, start, stop };
}

'use client';

import { useCallback } from 'react';

export function useNavigationSound() {
  const playNavigationSound = useCallback(() => {
  }, []);

  return { playNavigationSound };
}

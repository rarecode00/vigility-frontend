import { useCallback } from 'react';
import { api } from '../utils/api';

/**
 * Returns a `track(featureName)` function.
 * Fires POST /api/track silently — errors are swallowed so UI is never blocked.
 */
export function useTrack() {
  return useCallback((featureName) => {
    api.track(featureName).catch(() => {
      // intentionally silent — tracking should never break the UI
    });
  }, []);
}

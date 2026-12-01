import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { loadSettings } from '@/lib/profile';

// Profile › Privacy & trust, read back by the screens it affects. Order matches privacyCopy.toggles.
// Re-read whenever a screen comes into focus, so a change shows up as soon as someone goes back
export function usePrivacyChoices(userId: string | undefined) {
  const [values, setValues] = useState<boolean[]>([true, true, false]);

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let live = true;
      loadSettings('privacy', userId).then((loaded) => {
        if (live) setValues(loaded);
      });
      return () => {
        live = false;
      };
    }, [userId]),
  );

  return {
    // "Use my answers to personalize guidance": off hides May fit badges, fit reasons and For you
    personalize: values[0] !== false,
    // "Show Partner Highlights on Home"
    partnersOnHome: values[1] !== false,
  };
}

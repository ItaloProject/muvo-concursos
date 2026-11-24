import { useCallback, useEffect, useState } from "react";
import {
  hasSeenGuideOnboarding,
  markGuideOnboardingSeen,
} from "@/storage/guideOnboarding";

export function useGuideOnboarding(concursoId: string | undefined) {
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    if (!concursoId) {
      setVisible(false);
      setReady(true);
      return;
    }

    setReady(false);
    hasSeenGuideOnboarding(concursoId).then((seen) => {
      if (cancelled) return;
      setVisible(!seen);
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [concursoId]);

  const dismiss = useCallback(async () => {
    setVisible(false);
    if (concursoId) {
      await markGuideOnboardingSeen(concursoId);
    }
  }, [concursoId]);

  return { visible, ready, dismiss };
}

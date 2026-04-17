import { useEffect, useState } from 'react';

import type { TemplateOverview } from '../../domain/entities/TemplateOverview';

interface UseTemplateOverviewResult {
  isLoading: boolean;
  overview: TemplateOverview | null;
}

export function useTemplateOverview(
  getTemplateOverview: () => Promise<TemplateOverview>,
): UseTemplateOverviewResult {
  const [overview, setOverview] = useState<TemplateOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      const result = await getTemplateOverview();

      if (isMounted) {
        setOverview(result);
        setIsLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [getTemplateOverview]);

  return { isLoading, overview };
}

import { useQuery } from '@tanstack/react-query';
import { appVersionApi } from '@services/api';
import { CURRENT_VERSION_CODE } from '@config/appVersion';

/**
 * Checks the backend once per app session for a newer out-of-store build.
 * Silently no-ops on failure (offline, backend unreachable) — this is a
 * nice-to-have, never something worth surfacing an error for.
 */
export function useAppUpdateCheck() {
  const query = useQuery({
    queryKey: ['app', 'version'],
    queryFn: appVersionApi.check,
    retry: 0,
    staleTime: 60 * 60 * 1000,
  });

  const updateAvailable = !!query.data && query.data.versionCode > CURRENT_VERSION_CODE;

  return { info: query.data, updateAvailable };
}

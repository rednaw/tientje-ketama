import { uploadsEnabled } from '$lib/server/uploads';

export function load() {
  return { uploadsEnabled: uploadsEnabled() };
}

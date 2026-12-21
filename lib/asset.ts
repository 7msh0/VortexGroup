export const BASE_PATH = '/VortexGroup';

export function asset(path: string) {
  return path.startsWith('/') ? `${BASE_PATH}${path}` : path;
}

/**
 * Color scheme hook - always returns 'light' as the app only supports light mode
 */
export function useColorScheme() {
  return 'light' as const;
}

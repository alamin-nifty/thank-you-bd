/**
 * Color scheme hook - always returns 'light' as the app only supports light mode
 */
export function useColorScheme(): 'light' | 'dark' {
  return 'light';
}

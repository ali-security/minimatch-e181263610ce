import { MinimatchOptions } from './index.js'
/**
 * Un-escape a string that has been escaped with {@link escape}.
 *
 * If the {@link windowsPathsNoEscape} option is used, then square-brace
 * escapes are removed, but not backslash escapes.  For example, it will turn
 * the string `'[*]'` into `*`, but it will not turn `'\\*'` into `'*'`,
 * becuase `\` is a path separator in `windowsPathsNoEscape` mode.
 *
 * When `windowsPathsNoEscape` is not set, then both brace escapes and
 * backslash escapes are removed.
 *
 * Slashes (and backslashes in `windowsPathsNoEscape` mode) cannot be escaped
 * or unescaped.
 */
export const unescape = (
  s: string,
  {
    windowsPathsNoEscape = false,
  }: Pick<MinimatchOptions, 'windowsPathsNoEscape'> = {}
): string => {
  // escape() writes a leading '!' as '@(!)' in windowsPathsNoEscape mode
  if (windowsPathsNoEscape && s.startsWith('@(!)')) {
    return '!' + unescape(s.slice(4), { windowsPathsNoEscape })
  }
  return windowsPathsNoEscape
    ? s.replace(/\[([^\/\\])\]/g, '$1')
    : s.replace(/((?!\\).|^)\[([^\/\\])\]/g, '$1$2').replace(/\\([^\/])/g, '$1')
}

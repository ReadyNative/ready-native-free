import { ThemeProvider as NavigationThemeProvider } from "expo-router";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { ScopedTheme, Uniwind } from "uniwind";

import { useResolvedMode, useThemeMode } from "@/stores/theme-mode";
import { getNavigationTheme } from "@/theme/navigation";
import { colors, radius, space, type ResolvedMode, type ThemeMode } from "@/theme/tokens";
import type { Theme, ThemeProviderProps } from "@/components/ui/types";

/**
 * Resolved mode for the current subtree. `null` outside any provider, in
 * which case `useTheme` falls back to the store-resolved mode.
 */
const ModeContext = createContext<ResolvedMode | null>(null);

/**
 * Hand the stored preference to Uniwind. `system` | `light` | `dark` are
 * Uniwind's own theme names: `system` re-enables following the OS, a fixed
 * mode pins it (and Uniwind calls `Appearance.setColorScheme` on native, the
 * same call `setThemeMode` makes). On web it switches the `light`/`dark` class
 * on `<html>`, so a stored preference applies there too.
 */
function applyUniwindTheme(mode: ThemeMode): void {
  try {
    Uniwind.setTheme(mode);
  } catch {
    // Outside a running app (static web export) there is nothing to apply.
  }
}

/**
 * Uniwind theme provider.
 *
 * Reads the persisted preference (hydrated once by the root layout), pushes it
 * into Uniwind's active theme and hands the resolved mode to the `@/components/ui` theme
 * context and React Navigation.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const preference = useThemeMode();
  const mode = useResolvedMode();
  const navigationTheme = useMemo(() => getNavigationTheme(mode), [mode]);

  useEffect(() => {
    applyUniwindTheme(preference);
  }, [preference]);

  return (
    <ModeContext value={mode}>
      <NavigationThemeProvider value={navigationTheme}>{children}</NavigationThemeProvider>
    </ModeContext>
  );
}

/**
 * Force a scheme on a subtree regardless of the user preference. Adapter
 * extra (not part of `UiKit`); used by the dev catalog to preview dark mode.
 *
 * Uniwind's `ScopedTheme` re-resolves every `className` below it against that
 * theme - colour variables and `dark:` variants alike.
 */
export function ForcedMode({ mode, children }: { mode: ResolvedMode; children: ReactNode }) {
  return (
    <ModeContext value={mode}>
      <ScopedTheme theme={mode}>{children}</ScopedTheme>
    </ModeContext>
  );
}

export function useTheme(): Theme {
  const scoped = useContext(ModeContext);
  const resolved = useResolvedMode();
  const mode = scoped ?? resolved;
  return useMemo(() => ({ mode, colors: colors[mode], space, radius }), [mode]);
}

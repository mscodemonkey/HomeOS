export type ThemeMode = "system" | "light" | "dark";
export type GlassQuality = "full" | "reduced" | "opaque";

export interface AppearancePreferences {
  theme: ThemeMode;
  glass: GlassQuality;
}

export const defaultAppearance: AppearancePreferences = { theme: "system", glass: "full" };

export function applyAppearance(preferences: AppearancePreferences): void {
  const target = document.documentElement;
  target.dataset.homeosTheme = preferences.theme;
  target.dataset.homeosGlass = preferences.glass;
}

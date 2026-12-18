export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
}

export const defaultTheme: ThemeColors = {
  primary: "#F9B21A",
  secondary: "#231F1A",
  accent: "#B45309",
};

export const STORAGE_KEY = "rxsquare-theme-v4";

function hexToRgbTriplet(hex: string): string {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

export function hexToHslString(hex: string): string {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function applyTheme(colors: ThemeColors): void {
  const root = document.documentElement;
  root.style.setProperty("--brand-primary", hexToRgbTriplet(colors.primary));
  root.style.setProperty("--brand-secondary", hexToRgbTriplet(colors.secondary));
  root.style.setProperty("--brand-accent", hexToRgbTriplet(colors.accent));
  root.style.setProperty("--primary", hexToHslString(colors.primary));
  root.style.setProperty("--secondary", hexToHslString(colors.secondary));
  root.style.setProperty("--accent", hexToHslString(colors.accent));
  root.style.setProperty("--ring", hexToHslString(colors.primary));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
}

export function loadTheme(): ThemeColors {
  if (typeof window === "undefined") return defaultTheme;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultTheme;
    const parsed = JSON.parse(raw) as Partial<ThemeColors>;
    return {
      primary: parsed.primary ?? defaultTheme.primary,
      secondary: parsed.secondary ?? defaultTheme.secondary,
      accent: parsed.accent ?? defaultTheme.accent,
    };
  } catch {
    return defaultTheme;
  }
}

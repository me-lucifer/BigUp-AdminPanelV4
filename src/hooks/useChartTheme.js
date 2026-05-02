// Recharts doesn't consume Tailwind classes — we need concrete color strings.
// This hook returns theme-appropriate values so charts stay readable in both modes.
import { useThemeStore } from '../store/themeStore.js';

const themes = {
  dark: {
    grid: '#2A3560',
    axis: '#6F7BA0',
    tick: '#A0AAC4',
    tooltipBg: '#131B3A',
    tooltipBorder: '#2A3560',
    tooltipText: '#E8ECF4',
  },
  light: {
    grid: '#E5E7EB',
    axis: '#9CA3AF',
    tick: '#6B7280',
    tooltipBg: '#FFFFFF',
    tooltipBorder: '#E5E7EB',
    tooltipText: '#1A1A2E',
  },
};

export function useChartTheme() {
  const theme = useThemeStore((s) => s.theme);
  const c = themes[theme];
  return {
    ...c,
    tooltipStyle: {
      backgroundColor: c.tooltipBg,
      border: `1px solid ${c.tooltipBorder}`,
      borderRadius: 8,
      color: c.tooltipText,
      fontSize: 12,
      boxShadow: theme === 'light' ? '0 4px 12px rgba(0,0,0,0.08)' : '0 4px 12px rgba(0,0,0,0.4)',
    },
  };
}

export const RADIUS = { sm: 8, md: 12, lg: 20, xl: 28 };
export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const FONTS = { regular: '400', semibold: '600', bold: '700' };

export const LIGHT_COLORS = {
  mode: 'light',
  primary: '#169DAB',
  primaryDark: '#1F9795',
  cta: '#60C7D1',
  ctaPressed: '#44ABB2',
  badge: '#169DAB',
  background: '#FFFFFF',
  text: '#3D4039',
  textSecondary: '#6B7B6E',
  textOnPrimary: '#FFFFFF',
  textOnCta: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#F7FDFE',
  border: '#E0EFF0',
  success: '#169DAB',
  successBg: '#E8F8FA',
  danger: '#D64545',
  dangerBg: '#FBEAEA',
  badgeBg: '#E8F8FA',
  badgeText: '#1F9795',
  disabled: '#D4E4E6',
  disabledText: '#95AAA9',
  shadow: '#169DAB',
  statusBar: 'dark',
  gradientStart: '#169DAB',
  gradientEnd: '#60C7D1',
};

export const DARK_COLORS = {
  mode: 'dark',
  primary: '#60C7D1',
  primaryDark: '#169DAB',
  cta: '#44ABB2',
  ctaPressed: '#1F9795',
  badge: '#60C7D1',
  background: '#0F1A1B',
  text: '#E8F4F5',
  textSecondary: '#8CA8A9',
  textOnPrimary: '#0F1A1B',
  textOnCta: '#0F1A1B',
  surface: '#162425',
  surfaceAlt: '#1C2E2F',
  border: '#263C3D',
  success: '#60C7D1',
  successBg: '#1A2E2F',
  danger: '#FF6B6B',
  dangerBg: '#2E1A1A',
  badgeBg: '#1A2E2F',
  badgeText: '#60C7D1',
  disabled: '#1C2E2F',
  disabledText: '#4A6465',
  shadow: '#000000',
  statusBar: 'light',
  gradientStart: '#169DAB',
  gradientEnd: '#44ABB2',
};

export function getTypography(colors) {
  return {
    h1: { fontSize: 28, fontWeight: FONTS.bold, color: colors.text },
    h2: { fontSize: 21, fontWeight: FONTS.semibold, color: colors.text },
    h3: { fontSize: 18, fontWeight: FONTS.semibold, color: colors.text },
    body: { fontSize: 17, fontWeight: FONTS.regular, color: colors.text, lineHeight: 26 },
    caption: { fontSize: 13, fontWeight: FONTS.regular, color: colors.textSecondary },
    brand: { fontSize: 22, fontWeight: FONTS.bold, color: colors.primary },
    brandSmall: { fontSize: 15, fontWeight: FONTS.bold, color: colors.primary },
  };
}

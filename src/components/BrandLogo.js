import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './AppText';
import { FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const SIZES = {
  splash: { logo: 120, text: 26, tagline: 14, by: 11, gap: 10 },
  login: { logo: 100, text: 22, tagline: 13, by: 0, gap: 8 },
  header: { logo: 36, text: 16, tagline: 0, by: 0, gap: 6 },
  small: { logo: 28, text: 13, tagline: 0, by: 9, gap: 4 },
  tab: { logo: 24, text: 0, tagline: 0, by: 0, gap: 0 },
};

export default function BrandLogo({ size = 'header', style }) {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const s = SIZES[size] || SIZES.header;
  const showText = s.text > 0;
  const showTagline = s.tagline > 0;

  return (
    <View style={[styles.container, style]}>
      <Image
        source={require('../images/round-logo.png')}
        style={[styles.logo, { width: s.logo, height: s.logo, borderRadius: s.logo / 2 }]}
        resizeMode="contain"
      />
      {showText && (
        <Text style={[styles.text, { fontSize: s.text, color: colors.primary }]}>
          Farm Business School
        </Text>
      )}
      {showTagline && (
        <Text style={[styles.tagline, { fontSize: s.tagline, color: colors.textSecondary }]}>
          {t('app.tagline')}
        </Text>
      )}
      {s.by > 0 && (
        <Text style={[styles.by, { fontSize: s.by, color: colors.textSecondary }]}>
          {t('app.madeBy')}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  logo: {
    // Hardcoded white (not colors.surface) so the logo's own colors read
    // the same in light and dark theme instead of sitting on a dark card.
    backgroundColor: '#FFFFFF',
    shadowColor: '#169DAB',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  text: {
    fontWeight: FONTS.bold,
    marginTop: 8,
    letterSpacing: 0.5,
  },
  tagline: {
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  by: {
    marginTop: 2,
    textAlign: 'center',
    fontWeight: FONTS.semibold,
    letterSpacing: 0.4,
  },
});
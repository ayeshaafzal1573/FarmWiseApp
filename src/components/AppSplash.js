import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './AppText';
import { SPACING, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { PopInView, FadeInView, TypingDots } from './Motion';

// Startup splash — a soft decorative backdrop behind the main FarmerSchool
// mark, with the SoftSphere Solution credit kept small and out of the way at the
// bottom instead of competing with the brand for attention up top.
export default function AppSplash() {
  const { colors } = useTheme();
  const { t } = useLanguage();

  return (
    <View style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.blobLarge, { backgroundColor: colors.successBg }]} />
      <View style={[styles.blobSmall, { backgroundColor: colors.successBg }]} />

      <View style={styles.center}>
        <PopInView delay={60} fromScale={0.55}>
          <View style={[styles.logoRing, { borderColor: colors.border, backgroundColor: '#FFFFFF', shadowColor: colors.shadow }]}>
            <Image
              source={require('../images/round-logo.png')}
              style={styles.farmerLogo}
              resizeMode="contain"
            />
          </View>
        </PopInView>

        <FadeInView delay={280}>
          <Text style={[styles.brandTitle, { color: colors.primary }]}>Farm Business School</Text>
        </FadeInView>
        <FadeInView delay={380}>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>{t('app.tagline')}</Text>
        </FadeInView>

        <FadeInView delay={560} style={styles.dotsWrap}>
          <TypingDots color={colors.primary} />
        </FadeInView>
      </View>

      <FadeInView delay={220} style={styles.footer}>
        <Text style={[styles.madeBy, { color: colors.textSecondary }]}>{t('app.madeBy')}</Text>
      </FadeInView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  blobLarge: {
    position: 'absolute',
    width: 420, height: 420, borderRadius: 210,
    top: -140, right: -120,
    opacity: 0.6,
  },
  blobSmall: {
    position: 'absolute',
    width: 280, height: 280, borderRadius: 140,
    bottom: -100, left: -90,
    opacity: 0.5,
  },
  center: { alignItems: 'center', paddingHorizontal: SPACING.xl },
  logoRing: {
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  farmerLogo: { width: 96, height: 96 },
  brandTitle: { fontSize: 26, fontWeight: FONTS.bold, letterSpacing: -0.3, textAlign: 'center' },
  tagline: { fontSize: 13, marginTop: 6, textAlign: 'center' },
  dotsWrap: { marginTop: SPACING.xxl },
  footer: {
    position: 'absolute',
    bottom: SPACING.xl,
    alignItems: 'center',
  },
  madeBy: { fontSize: 11, fontWeight: FONTS.semibold, marginTop: 4, letterSpacing: 0.3 },
});

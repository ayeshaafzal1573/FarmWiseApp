import React, { useMemo } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './AppText';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { localize } from '../data/content';
import { ProgressBar } from './UI';
import { AnimatedPressable } from './Motion';

// cropId -> course image. Real photo where we have one; falls back to the
// generated placeholder for crops without a real photo supplied yet
// (mango/wheat/cotton aren't available yet anyway).
const CROP_IMAGE = {
  apricot: require('../images/l1-introduction.jpeg'),
  apple: require('../images/apple-crop.jpg'),
  onion: require('../images/onion-crop.jpg'),
  cattle: require('../images/cattle-crop.jpg'),
  goat: require('../images/goat-crop.jpg'),
  mango: require('../../assets/course-mango.png'),
  wheat: require('../../assets/course-wheat.png'),
  cotton: require('../../assets/course-cotton.png'),
};

export default function CourseImageCard({ crop, progress, onPress, style }) {
  const { colors } = useTheme();
  const { language, t } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const image = CROP_IMAGE[crop.id] || require('../../assets/course-apricot.png');
  const accent = crop.color || colors.primary;

  return (
    <AnimatedPressable onPress={onPress} disabled={!crop.available} style={[styles.wrap, style]}>
      <View style={[styles.card, { borderColor: accent }, !crop.available && styles.locked]}>
        <Image source={image} style={styles.bg} resizeMode="cover" />
        {/* Stacked bottom-anchored bands, each a bit shorter and darker
            than the last, fake a smooth gradient (no gradient lib) — and
            keep the dark part confined to a slim strip behind the text
            instead of covering most of the card. */}
        <View style={styles.overlayBand1} />
        <View style={styles.overlayBand2} />
        <View style={styles.overlayBand3} />
        <View style={styles.overlayBand4} />

        {/* Big, colorful crop-emoji badge — more fun and recognizable at a
            glance than a plain small logo watermark. */}
        <View style={[styles.emojiBadge, { backgroundColor: accent }]}>
          <Text style={styles.emoji}>{crop.icon}</Text>
        </View>

        {!crop.available && (
          <View style={styles.comingSoon}>
            <Text style={styles.comingSoonText}>{t('courseCard.comingSoon')}</Text>
          </View>
        )}
        <View style={styles.content}>
          <Text style={[styles.title, styles.textShadow]}>{localize(crop.name, language)}</Text>
          <Text style={[styles.subtitle, styles.textShadow]} numberOfLines={1}>{localize(crop.tagline, language)}</Text>
          {crop.available && (
            <View style={styles.progressWrap}>
              <View style={styles.progressTrackWrap}>
                <ProgressBar pct={progress} height={5} color={accent} />
              </View>
              <View style={[styles.pctChip, { backgroundColor: accent }]}>
                <Text style={styles.pct}>{progress}%</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </AnimatedPressable>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    wrap: { marginBottom: SPACING.md, borderRadius: RADIUS.xl },
    card: {
      height: 160,
      borderRadius: RADIUS.xl,
      overflow: 'hidden',
      position: 'relative',
      borderWidth: 2.5,
      shadowColor: colors.shadow,
      shadowOpacity: 0.16,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4,
    },
    locked: { opacity: 0.8 },
    bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
    overlayBand1: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%',
      backgroundColor: 'rgba(0,0,0,0.05)',
    },
    overlayBand2: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
      backgroundColor: 'rgba(0,0,0,0.12)',
    },
    overlayBand3: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '28%',
      backgroundColor: 'rgba(0,0,0,0.22)',
    },
    overlayBand4: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '16%',
      backgroundColor: 'rgba(0,0,0,0.34)',
    },
    emojiBadge: {
      position: 'absolute', top: 12, left: 12,
      width: 46, height: 46, borderRadius: 23,
      alignItems: 'center', justifyContent: 'center',
      borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)',
      shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 4,
    },
    emoji: { fontSize: 24 },
    comingSoon: {
      position: 'absolute', top: 12, right: 12,
      backgroundColor: 'rgba(255,255,255,0.92)',
      paddingHorizontal: 12, paddingVertical: 5,
      borderRadius: RADIUS.xl,
    },
    comingSoonText: { color: colors.text, fontSize: 11, fontWeight: FONTS.bold, letterSpacing: 0.2 },
    content: {
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
    },
    textShadow: {
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 4,
    },
    title: { color: '#FFFFFF', fontSize: 19, fontWeight: FONTS.bold, letterSpacing: -0.2 },
    subtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 12, marginTop: 1 },
    progressWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 7, gap: 8 },
    progressTrackWrap: { flex: 1 },
    pctChip: {
      paddingHorizontal: 8, paddingVertical: 2,
      borderRadius: RADIUS.xl,
    },
    pct: { color: '#FFFFFF', fontSize: 11, fontWeight: FONTS.bold },
  });
}

import React, { useEffect, useMemo, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import Text from './AppText';
import { RADIUS, SPACING } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { PopInView } from './Motion';

export function Card({ children, style }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return <View style={[styles.card, style]}>{children}</View>;
}

// `color` lets callers tint the fill (e.g. a per-crop accent color) instead
// of always using the theme's primary teal.
export function ProgressBar({ pct = 0, height = 8, color }) {
  const { colors } = useTheme();
  const fillColor = color || colors.primary;
  const clamped = Math.max(0, Math.min(100, pct));
  const anim = useRef(new Animated.Value(0)).current;
  const didMount = useRef(false);

  useEffect(() => {
    Animated.timing(anim, {
      toValue: clamped,
      duration: didMount.current ? 600 : 900,
      delay: didMount.current ? 0 : 150,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    didMount.current = true;
  }, [clamped, anim]);

  const width = anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });

  return (
    <View style={[styles.track, { height, backgroundColor: colors.border }]}>
      <Animated.View style={[styles.fill, { width, height, backgroundColor: fillColor }]}>
        {/* Thin glossy highlight along the top — a cheap way to make a flat
            fill color feel a little more alive without a gradient lib. */}
        <View style={styles.fillGloss} />
      </Animated.View>
    </View>
  );
}

// Small section title with a colored accent bar — the shared "clean &
// minimal" heading style used across screens instead of a bare heading.
export function SectionHeading({ label, isRTL, style }) {
  const { colors } = useTheme();
  return (
    <View style={[headingStyles.row, isRTL && { flexDirection: 'row-reverse' }, style]}>
      <View style={[headingStyles.accent, { backgroundColor: colors.primary }]} />
      <Text style={[headingStyles.title, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{label}</Text>
    </View>
  );
}

export function Badge({ text, tone = 'badge', animated = true }) {
  const { colors } = useTheme();
  const bg = tone === 'success' ? colors.successBg : tone === 'danger' ? colors.dangerBg : colors.badgeBg;
  const color = tone === 'success' ? colors.primary : tone === 'danger' ? colors.danger : colors.badgeText;
  const content = (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color }]}>{text}</Text>
    </View>
  );
  if (!animated) return content;
  return <PopInView>{content}</PopInView>;
}

function makeStyles(colors) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
      shadowColor: colors.shadow,
      shadowOpacity: colors.mode === 'dark' ? 0.35 : 0.07,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
  });
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  fillGloss: {
    position: 'absolute', top: 0, left: 0, right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: RADIUS.sm,
    alignSelf: 'flex-start',
  },
  badgeText: { fontSize: 12, fontWeight: '600' },
});

const headingStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.md },
  accent: { width: 4, height: 18, borderRadius: 2 },
  title: { fontSize: 19, fontWeight: '700', letterSpacing: -0.2 },
});

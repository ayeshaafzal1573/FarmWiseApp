import React, { useEffect, useMemo, useRef } from 'react';
import { View, ScrollView, StyleSheet, Alert, Animated, Pressable, Image } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { useAttendance } from '../context/AttendanceContext';
import { Card } from '../components/UI';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';
import AppIcon from '../components/AppIcon';
import { FadeInView, PopInView } from '../components/Motion';

const MODES = [
  { key: 'light', labelKey: 'theme.light', icon: 'sunny' },
  { key: 'dark', labelKey: 'theme.dark', icon: 'moon' },
  { key: 'system', labelKey: 'theme.auto', icon: 'phone-portrait' },
];

// `Ionicons` doesn't forward a ref that supports `setNativeProps`, so
// `Animated.createAnimatedComponent(Ionicons)` crashes at animation time
// ("this._icon.setNativeProps is not a function"). Cross-fading two plain
// icons via an Animated.View's opacity gets the same smooth color swap
// without animating the icon itself.
function CrossfadeIcon({ icon, size, anim, colorInactive, colorActive }) {
  const inactiveOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  return (
    <View style={{ width: size, height: size }}>
      <Animated.View style={{ position: 'absolute', opacity: inactiveOpacity }}>
        <Ionicons name={icon} size={size} color={colorInactive} />
      </Animated.View>
      <Animated.View style={{ position: 'absolute', opacity: anim }}>
        <Ionicons name={icon} size={size} color={colorActive} />
      </Animated.View>
    </View>
  );
}

function ThemeToggle({ colors, styles, t }) {
  const { mode, setMode } = useTheme();

  return (
    <View style={styles.toggleRow}>
      {MODES.map((m) => (
        <ThemePill
          key={m.key}
          icon={m.icon}
          label={t(m.labelKey)}
          active={mode === m.key}
          onPress={() => setMode(m.key)}
          colors={colors}
          styles={styles}
        />
      ))}
    </View>
  );
}

function ThemePill({ icon, label, active, onPress, colors, styles }) {
  const anim = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, { toValue: active ? 1 : 0, useNativeDriver: false, friction: 8, tension: 70 }).start();
  }, [active, anim]);

  const backgroundColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.surface, colors.primary] });
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] });
  const textColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.text, colors.textOnPrimary] });

  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      <Animated.View style={[styles.pill, { backgroundColor, transform: [{ scale }] }]}>
        <SideBySide icon={icon} label={label} anim={anim} colors={colors} textColor={textColor} pillTextStyle={styles.pillText} />
      </Animated.View>
    </Pressable>
  );
}

function SideBySide({ icon, label, anim, colors, textColor, pillTextStyle }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
      {icon ? (
        <CrossfadeIcon icon={icon} size={16} anim={anim} colorInactive={colors.text} colorActive={colors.textOnPrimary} />
      ) : null}
      <Animated.Text style={[pillTextStyle, { color: textColor }]} allowFontScaling={false} maxFontSizeMultiplier={1}>
        {label}
      </Animated.Text>
    </View>
  );
}

function LanguageSwitcher({ colors, styles }) {
  const { language, setLanguage, languages } = useLanguage();

  return (
    <View style={styles.langGrid}>
      {languages.map((lang) => (
        <LanguagePill
          key={lang.code}
          label={lang.nativeLabel}
          active={language === lang.code}
          onPress={() => setLanguage(lang.code)}
          colors={colors}
          styles={styles}
        />
      ))}
    </View>
  );
}

function LanguagePill({ label, active, onPress, colors, styles }) {
  const anim = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, { toValue: active ? 1 : 0, useNativeDriver: false, friction: 8, tension: 70 }).start();
  }, [active, anim]);

  const backgroundColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.surface, colors.primary] });
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] });
  const textColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.text, colors.textOnPrimary] });

  return (
    <Pressable onPress={onPress} style={styles.langPillWrap}>
      <Animated.View style={[styles.pill, { backgroundColor, transform: [{ scale }] }]}>
        <SideBySide label={label} anim={anim} colors={colors} textColor={textColor} pillTextStyle={styles.pillText} />
      </Animated.View>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { colors, typography } = useTheme();
  const { t, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { user, logout } = useAuth();
  const { getOverallStats, resetProgress } = useProgress();
  const { getAttendanceCount } = useAttendance();
  const stats = getOverallStats();
  const attendanceCount = getAttendanceCount();

  const confirmReset = () => {
    Alert.alert(t('profile.resetTitle'), t('profile.resetMsg'), [
      { text: t('profile.cancel'), style: 'cancel' },
      { text: t('profile.confirmReset'), style: 'destructive', onPress: resetProgress },
    ]);
  };

  const confirmLogout = () => {
    Alert.alert(t('profile.logoutTitle'), t('profile.logoutMsg'), [
      { text: t('profile.cancel'), style: 'cancel' },
      { text: t('profile.logout'), style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <PopInView delay={60}>
          <View style={styles.logoWrap}>
            <Image source={require('../images/round-logo.png')} style={styles.logo} resizeMode="contain" />
          </View>
        </PopInView>
        <FadeInView delay={160}>
          <Text style={[styles.brand, { color: colors.primary }]}>Farm Business School</Text>
          <Text style={[typography.caption, { textAlign: 'center', marginTop: 2 }]}>{t('app.tagline')}</Text>
        </FadeInView>
        <FadeInView delay={200}>
          <Text style={[typography.h1, styles.name]}>{user?.name || 'Farmer'}</Text>
          <Text style={[typography.caption, styles.email]}>{user?.cnic || ''}</Text>
        </FadeInView>

        <FadeInView delay={260} style={{ width: '100%' }}>
          <Card style={{ width: '100%', marginTop: SPACING.xl }}>
            <Row label={t('profile.lessonsCompleted')} icon="book" value={`${stats.doneLessons}/${stats.totalLessons}`} colors={colors} isRTL={isRTL} />
            <Row label={t('profile.quizzesTaken')} icon="quiz" value={`${stats.quizzesTaken}`} colors={colors} isRTL={isRTL} />
            <Row label={t('profile.avgQuizScore')} icon="trophy" value={`${stats.avgQuizPct}%`} colors={colors} isRTL={isRTL} />
            <Row label={t('profile.attendanceDays')} icon="calendar" value={`${attendanceCount}`} colors={colors} isRTL={isRTL} last />
          </Card>
        </FadeInView>

        <FadeInView delay={320} style={{ width: '100%' }}>
          <Text style={[typography.caption, styles.sectionLabel]}>{t('profile.appearance')}</Text>
          <ThemeToggle colors={colors} styles={styles} t={t} />
        </FadeInView>

        <FadeInView delay={360} style={{ width: '100%' }}>
          <Text style={[typography.caption, styles.sectionLabel]}>{t('profile.language')}</Text>
          <LanguageSwitcher colors={colors} styles={styles} />
        </FadeInView>

        <FadeInView delay={380} style={{ width: '100%' }}>
          <Button label={t('profile.resetProgress')} variant="outline" onPress={confirmReset} style={{ width: '100%', marginTop: SPACING.xl }} />
          <Button label={t('profile.logout')} variant="primary" onPress={confirmLogout} style={{ width: '100%', marginTop: SPACING.sm }} />
        </FadeInView>

        <FadeInView delay={440} style={{ width: '100%', marginTop: SPACING.xl }}>
          <BrandLogo size="small" />
          <Text style={[typography.caption, styles.footerNote]}>{t('profile.footerNote')}</Text>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, icon, value, last, colors, isRTL }) {
  return (
    <View style={[rowStyles.row, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }, isRTL && { flexDirection: 'row-reverse' }]}>
      <View style={[rowStyles.iconWrap, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}>
        <AppIcon name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={[rowStyles.label, { color: colors.textSecondary, textAlign: isRTL ? 'right' : 'left' }]}>{label}</Text>
      <Text style={[rowStyles.value, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const rowStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.sm },
  iconWrap: { width: 26, marginRight: SPACING.sm },
  label: { fontSize: 14, flex: 1 },
  value: { fontSize: 14, fontWeight: '600' },
});

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1, alignItems: 'center', padding: SPACING.xl, paddingTop: SPACING.xl * 1.5, paddingBottom: SPACING.xl * 1.5 },
    logoWrap: {
      width: 96, height: 96, borderRadius: 48,
      // Hardcoded white so the logo reads the same in light and dark theme.
      backgroundColor: '#FFFFFF',
      alignItems: 'center', justifyContent: 'center',
      borderWidth: 2, borderColor: colors.primary,
      marginBottom: SPACING.sm,
    },
    logo: { width: 80, height: 80 },
    brand: { fontSize: 22, fontWeight: FONTS.bold, textAlign: 'center' },
    name: { fontSize: 20, textAlign: 'center', marginTop: SPACING.md },
    email: { marginTop: 2, textAlign: 'center' },
    sectionLabel: { marginTop: SPACING.lg, marginBottom: SPACING.sm, textAlign: 'center' },
    toggleRow: {
      flexDirection: 'row',
      backgroundColor: colors.surfaceAlt,
      borderRadius: RADIUS.md,
      padding: 4,
      gap: 4,
      borderWidth: 1,
      borderColor: colors.border,
    },
    langGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      backgroundColor: colors.surfaceAlt,
      borderRadius: RADIUS.md,
      padding: 4,
      gap: 4,
      borderWidth: 1,
      borderColor: colors.border,
    },
    langPillWrap: { width: '48.5%' },
    pill: {
      paddingVertical: 12,
      borderRadius: RADIUS.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pillText: { fontSize: 13, fontWeight: '600' },
    footerNote: { textAlign: 'center', marginTop: SPACING.sm },
  });
}

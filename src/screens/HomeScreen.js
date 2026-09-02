import React, { useMemo } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { CROPS, COURSES } from '../data/content';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import AttendanceCard from '../components/AttendanceCard';
import CourseImageCard from '../components/CourseImageCard';
import AppIcon from '../components/AppIcon';
import SpeakerButton from '../components/SpeakerButton';
import { Card, ProgressBar, SectionHeading } from '../components/UI';
import { AnimatedPressable, FadeInView, PopInView } from '../components/Motion';

// Compact "how am I doing overall" card, right near the top so it's the
// first thing a returning learner sees — not buried below the hero banner.
function ProgressSummaryCard({ stats, t, colors, styles, isRTL, onPress }) {
  return (
    <AnimatedPressable onPress={onPress}>
      <Card style={styles.progressCard}>
        <View style={[styles.progressCardTop, isRTL && { flexDirection: 'row-reverse' }]}>
          <View style={[styles.progressPctBadge, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}>
            <Text style={styles.progressPctBadgeText}>{stats.lessonPct}%</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.progressCardTitle, { textAlign: isRTL ? 'right' : 'left' }]}>{t('progress.title')}</Text>
            <Text style={[styles.progressCardSub, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t('progress.lessonsCompletePct', { pct: stats.lessonPct })}
            </Text>
          </View>
          <AppIcon name="chevron-forward" size={18} color={colors.textSecondary} />
        </View>
        <ProgressBar pct={stats.lessonPct} height={6} />
      </Card>
    </AnimatedPressable>
  );
}

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const { t, locale, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { user } = useAuth();
  const { getCourseCompletion, getOverallStats } = useProgress();
  const displayName = user?.name?.trim() || 'Farmer';
  const welcomeText = `${t('home.greeting')} ${displayName}. ${t('home.subtitle')}`;
  const stats = getOverallStats();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* User's name — the very first thing on the page */}
        <FadeInView>
          <View style={[styles.topRow, isRTL && { flexDirection: 'row-reverse' }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.topGreeting, { textAlign: isRTL ? 'right' : 'left' }]}>{t('home.greeting')}</Text>
              <Text style={[styles.topName, { textAlign: isRTL ? 'right' : 'left' }]}>{displayName}</Text>
            </View>
            <SpeakerButton text={welcomeText} size="sm" language={locale} />
          </View>
        </FadeInView>

        {/* Progress — near the top, not buried under everything else */}
        <FadeInView delay={60}>
          <ProgressSummaryCard
            stats={stats}
            t={t}
            colors={colors}
            styles={styles}
            isRTL={isRTL}
            onPress={() => navigation.navigate('Progress')}
          />
        </FadeInView>

        {/* Hero banner — short strip, not a full page section */}
        <FadeInView delay={120}>
          <View style={styles.hero}>
            <Image source={require('../../assets/hero-farmer.png')} style={styles.heroImage} resizeMode="cover" />
            <View style={styles.heroOverlay} />
            <Text style={[styles.heroSub, { textAlign: isRTL ? 'right' : 'left' }]}>{t('home.subtitle')}</Text>
          </View>
        </FadeInView>

        {/* Attendance — eye-catching first action */}
        <AttendanceCard />

        {/* Courses */}
        <FadeInView delay={160}>
          <SectionHeading label={t('home.yourCourses')} isRTL={isRTL} />
        </FadeInView>
        {CROPS.map((crop, index) => {
          const courses = COURSES[crop.id] || [];
          const course = courses[0];
          const pct = crop.available && course ? getCourseCompletion(course) : 0;
          return (
            <PopInView key={crop.id} delay={180 + index * 90} fromScale={0.9}>
              <CourseImageCard
                crop={crop}
                progress={pct}
                onPress={() => crop.available && navigation.navigate('CourseDetail', { courseId: course.id })}
              />
            </PopInView>
          );
        })}

        {/* Footer branding */}
        <FadeInView delay={500} style={styles.footer}>
          <Image source={require('../images/round-logo.png')} style={styles.footerLogo} resizeMode="contain" />
          <Text style={styles.footerText}>{t('app.footerBrand')}</Text>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { padding: SPACING.lg, paddingTop: SPACING.sm, paddingBottom: 40 },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    topGreeting: { fontSize: 13, fontWeight: FONTS.semibold, color: colors.textSecondary },
    topName: { fontSize: 24, fontWeight: FONTS.bold, color: colors.text, letterSpacing: -0.3, marginTop: 1 },
    progressCard: { marginBottom: SPACING.md },
    progressCardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm },
    progressPctBadge: {
      width: 46, height: 46, borderRadius: 23,
      backgroundColor: colors.primary,
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
      shadowColor: colors.shadow, shadowOpacity: 0.3, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3,
    },
    progressPctBadgeText: { color: colors.textOnPrimary, fontSize: 13, fontWeight: FONTS.bold },
    progressCardTitle: { fontSize: 14, fontWeight: FONTS.bold, color: colors.text },
    progressCardSub: { fontSize: 11, color: colors.textSecondary, marginTop: 1 },
    hero: {
      height: 100,
      borderRadius: RADIUS.lg,
      overflow: 'hidden',
      position: 'relative',
      marginBottom: SPACING.md,
      justifyContent: 'flex-end',
      shadowColor: colors.shadow,
      shadowOpacity: 0.15,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 5 },
      elevation: 3,
    },
    heroImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
    heroOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(20,60,55,0.42)',
    },
    heroSub: { color: '#FFFFFF', fontSize: 14, fontWeight: FONTS.semibold, padding: SPACING.md, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
    footer: {
      alignItems: 'center',
      marginTop: SPACING.lg,
      paddingTop: SPACING.lg,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    footerLogo: { width: 36, height: 36, marginBottom: 8, borderRadius: 18, backgroundColor: '#FFFFFF' },
    footerText: { fontSize: 12, color: colors.textSecondary, fontWeight: FONTS.semibold, textAlign: 'center' },
  });
}

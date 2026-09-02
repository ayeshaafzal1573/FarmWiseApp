import React, { useMemo } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { COURSES, CROPS, localize } from '../data/content';
import { useProgress } from '../context/ProgressContext';
import { Card, ProgressBar, Badge, SectionHeading } from '../components/UI';
import { useAttendance } from '../context/AttendanceContext';
import BrandHeader from '../components/BrandHeader';
import AppIcon from '../components/AppIcon';
import { FadeInView, PopInView } from '../components/Motion';

function AchievementTile({ achievement, delay, colors, styles, t }) {
  const { id, icon, unlocked } = achievement;
  return (
    <PopInView delay={delay} style={styles.badgeTileWrap} fromScale={0.85}>
      <Card style={[styles.badgeTile, !unlocked && styles.badgeTileLocked]}>
        <View style={[styles.badgeIconWrap, { backgroundColor: unlocked ? colors.successBg : colors.surfaceAlt }]}>
          <AppIcon
            name={unlocked ? icon : 'lock'}
            size={26}
            color={unlocked ? colors.primary : colors.textSecondary}
          />
        </View>
        <Text style={[styles.badgeTitle, { color: unlocked ? colors.text : colors.textSecondary }]} numberOfLines={1}>
          {t(`achv.${id}.title`)}
        </Text>
        <Text style={styles.badgeDesc} numberOfLines={2}>{t(`achv.${id}.description`)}</Text>
      </Card>
    </PopInView>
  );
}

function StatCard({ icon, value, label, delay, colors, styles }) {
  return (
    <PopInView delay={delay} style={styles.statCardWrap}>
      <View style={styles.statCard}>
        <AppIcon name={icon} size={26} color="#FFFFFF" />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={[styles.statLabel, { color: '#E6F5F6' }]}>{label}</Text>
      </View>
    </PopInView>
  );
}

export default function ProgressScreen() {
  const { colors, typography } = useTheme();
  const { t, language, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { getCourseCompletion, getQuizResult, getOverallStats, getAchievements } = useProgress();
  const { getAttendanceCount } = useAttendance();
  const stats = getOverallStats();
  const achievements = getAchievements();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const attendanceCount = getAttendanceCount();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <FadeInView>
          <BrandHeader title={t('progress.title')} />
        </FadeInView>

        <View style={styles.statsRow}>
          <StatCard icon="book" value={`${stats.doneLessons}/${stats.totalLessons}`} label={t('progress.lessonsDone')} delay={80} colors={colors} styles={styles} />
          <StatCard icon="quiz" value={`${stats.quizzesTaken}`} label={t('progress.quizzesTaken')} delay={160} colors={colors} styles={styles} />
          <StatCard icon="trophy" value={`${stats.avgQuizPct}%`} label={t('progress.avgScore')} delay={240} colors={colors} styles={styles} />
        </View>

        <PopInView delay={320} style={styles.attendanceCardWrap}>
          <Card style={styles.attendanceCard}>
            <View style={[styles.attendanceRow, isRTL && { flexDirection: 'row-reverse' }]}>
              <View style={[styles.attendanceIconWrap, isRTL && { marginRight: 0, marginLeft: SPACING.md }]}>
                <AppIcon name="calendar" size={28} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.attendanceValue, { textAlign: isRTL ? 'right' : 'left' }]}>{attendanceCount}</Text>
                <Text style={[typography.caption, { marginTop: 2, textAlign: isRTL ? 'right' : 'left' }]}>{t('progress.attendanceDays')}</Text>
              </View>
            </View>
          </Card>
        </PopInView>

        <FadeInView delay={380}>
          <View style={[styles.sectionHeadingRow, isRTL && { flexDirection: 'row-reverse' }]}>
            <SectionHeading label={t('progress.achievements')} isRTL={isRTL} style={{ marginBottom: 0 }} />
            <Text style={[typography.caption, styles.badgeCount]}>{unlockedCount}/{achievements.length}</Text>
          </View>
        </FadeInView>
        <View style={styles.badgeGrid}>
          {achievements.map((a, i) => (
            <AchievementTile key={a.id} achievement={a} delay={420 + i * 50} colors={colors} styles={styles} t={t} />
          ))}
        </View>

        <FadeInView delay={700}>
          <SectionHeading label={t('progress.byCourse')} isRTL={isRTL} />
        </FadeInView>
        {CROPS.filter((c) => c.available).map((crop, index) =>
          (COURSES[crop.id] || []).map((course) => {
            const pct = getCourseCompletion(course);
            const quizResult = getQuizResult(course.quiz.id);
            const title = localize(course.title, language);
            return (
              <FadeInView key={course.id} delay={740 + index * 60}>
                <Card style={{ marginBottom: SPACING.md }}>
                  <View style={[{ flexDirection: 'row', alignItems: 'center' }, isRTL && { flexDirection: 'row-reverse' }]}>
                    <View style={[styles.courseIconBox, isRTL && { marginRight: 0, marginLeft: SPACING.md }]}>
                      <AppIcon name={crop.icon} size={26} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.h3, { textAlign: isRTL ? 'right' : 'left' }]}>{title}</Text>
                      <Text style={[typography.caption, { marginTop: 1, textAlign: isRTL ? 'right' : 'left' }]}>
                        {t('progress.lessonsCompletePct', { pct })}
                      </Text>
                    </View>
                    {pct === 100 && <Badge text={t('progress.lessonsDoneBadge')} tone="success" />}
                  </View>
                  <View style={{ marginTop: SPACING.sm }}>
                    <ProgressBar pct={pct} />
                  </View>
                  {quizResult ? (
                    <Text style={[styles.quizLine, { textAlign: isRTL ? 'right' : 'left' }]}>
                      {t('progress.quizLine', { score: quizResult.score, total: quizResult.total, pct: quizResult.pct })}
                    </Text>
                  ) : (
                    <Text style={[typography.caption, styles.quizLineMuted, { textAlign: isRTL ? 'right' : 'left' }]}>
                      {t('progress.quizNotAttempted')}
                    </Text>
                  )}
                </Card>
              </FadeInView>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { padding: SPACING.lg, paddingBottom: 40 },
    statsRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
    statCardWrap: { flex: 1 },
    statCard: {
      backgroundColor: colors.primary,
      borderRadius: RADIUS.lg,
      alignItems: 'center',
      paddingVertical: SPACING.md,
      shadowColor: colors.shadow,
      shadowOpacity: 0.18,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 5 },
      elevation: 3,
    },
    statIcon: { fontSize: 26 },
    statValue: { fontSize: 22, fontWeight: FONTS.bold, color: '#FFFFFF', marginTop: 4 },
    statLabel: { fontSize: 11, marginTop: 2, textAlign: 'center' },
    sectionHeading: { marginBottom: SPACING.sm },
    sectionHeadingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: SPACING.sm,
    },
    badgeCount: { fontWeight: '600' },
    attendanceCardWrap: { marginBottom: SPACING.lg },
    attendanceCard: { backgroundColor: colors.surfaceAlt },
    attendanceRow: { flexDirection: 'row', alignItems: 'center' },
    attendanceIconWrap: {
      width: 56,
      height: 56,
      borderRadius: RADIUS.md,
      backgroundColor: colors.successBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: SPACING.md,
    },
    attendanceValue: { fontSize: 20, fontWeight: FONTS.bold, color: colors.primary },
    courseIconBox: {
      width: 48, height: 48, borderRadius: RADIUS.sm,
      backgroundColor: colors.successBg,
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md,
    },
    quizLine: { fontSize: 12, color: colors.primary, fontWeight: '600', marginTop: SPACING.sm },
    quizLineMuted: { marginTop: SPACING.sm },
    badgeGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: SPACING.lg,
    },
    badgeTileWrap: { width: '48%', marginBottom: SPACING.sm },
    badgeTile: { alignItems: 'center', paddingVertical: SPACING.md },
    badgeTileLocked: { opacity: 0.55 },
    badgeIconWrap: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: SPACING.xs,
    },
    badgeTitle: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
    badgeDesc: { fontSize: 11, color: colors.textSecondary, textAlign: 'center', marginTop: 2 },
  });
}

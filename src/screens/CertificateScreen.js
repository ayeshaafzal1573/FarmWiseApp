import React, { useMemo } from 'react';
import { View, ScrollView, StyleSheet, Share, Image } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { getCourseById, localize } from '../data/content';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { formatDate } from '../utils/formatDate';
import Button from '../components/Button';
import AppIcon from '../components/AppIcon';
import { FadeInView, PopInView } from '../components/Motion';

export default function CertificateScreen({ route, navigation }) {
  const { colors, typography } = useTheme();
  const { t, language, locale } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { courseId } = route.params;
  const result = getCourseById(courseId);
  const { user } = useAuth();
  const { getQuizResult } = useProgress();

  if (!result) {
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Text style={typography.body}>{t('courseDetail.notFound')}</Text>
      </SafeAreaView>
    );
  }

  const { course } = result;
  const title = localize(course.title, language);
  const quizTitle = localize(course.quiz.title, language);
  const quizResult = getQuizResult(course.quiz.id);
  const passed = quizResult && quizResult.pct >= course.quiz.passScore;
  const name = user?.name || 'Farmer';
  const dateLabel = quizResult ? formatDate(quizResult.date, locale) : '';

  const onShare = async () => {
    try {
      await Share.share({
        message: t('certificate.shareMessage', { course: title, pct: quizResult?.pct ?? 0 }),
      });
    } catch (e) {
      // user cancelled — non-fatal
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        {!passed ? (
          <FadeInView style={styles.notReady}>
            <AppIcon name="book" size={48} color={colors.primary} />
            <Text style={[typography.h2, { textAlign: 'center', marginTop: SPACING.sm }]}>
              {t('certificate.noneYet')}
            </Text>
            <Text style={[typography.body, styles.notReadyNote]}>
              {t('certificate.needPass', { quizTitle, passScore: course.quiz.passScore })}
            </Text>
            <Button label={t('lesson.backToCourse')} onPress={() => navigation.navigate('CourseDetail', { courseId })} style={{ marginTop: SPACING.xl, width: '100%' }} />
          </FadeInView>
        ) : (
          <>
            <PopInView fromScale={0.85} style={{ width: '100%' }}>
              <View style={styles.certificate}>
                <Image source={require('../../assets/certificate-bg.png')} style={styles.certBg} resizeMode="cover" />
                <View style={styles.certInner}>
                  <View style={styles.logoWrap}>
                    <Image source={require('../images/round-logo.png')} style={styles.logo} resizeMode="contain" />
                  </View>
                  <Text style={styles.brand}>Farm Business School</Text>
                  <Text style={styles.kicker}>{t('certificate.completionLabel')}</Text>
                  <View style={styles.rule} />
                  <Text style={styles.presentedTo}>{t('certificate.certifies')}</Text>
                  <Text style={styles.name}>{name}</Text>
                  <Text style={styles.presentedTo}>{t('certificate.completedText')}</Text>
                  <Text style={styles.courseTitle}>{title}</Text>
                  <Text style={styles.score}>
                    {t('certificate.finalScore', { score: quizResult.score, total: quizResult.total, pct: quizResult.pct })}
                  </Text>
                  <View style={styles.rule} />
                  <Text style={styles.footerRow}>{t('certificate.footerRow', { date: dateLabel })}</Text>
                  <Text style={styles.tagline}>{t('app.tagline')}</Text>
                </View>
              </View>
            </PopInView>

            <FadeInView delay={260} style={{ width: '100%' }}>
              <Button label={t('certificate.share')} variant="cta" onPress={onShare} style={{ marginTop: SPACING.xl, width: '100%' }} />
              <Button
                label={t('lesson.backToCourse')}
                variant="outline"
                onPress={() => navigation.navigate('CourseDetail', { courseId })}
                style={{ marginTop: SPACING.sm, width: '100%' }}
              />
            </FadeInView>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { padding: SPACING.xl, alignItems: 'center', flexGrow: 1, justifyContent: 'center' },
    notReady: { alignItems: 'center', width: '100%' },
    notReadyNote: { textAlign: 'center', color: colors.textSecondary, marginTop: SPACING.sm },
    certificate: {
      width: '100%',
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      overflow: 'hidden',
      borderWidth: 2,
      borderColor: colors.primary,
      position: 'relative',
      shadowColor: colors.shadow,
      shadowOpacity: colors.mode === 'dark' ? 0.4 : 0.12,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 5 },
      elevation: 5,
    },
    certBg: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      width: '100%', height: '100%',
      opacity: 0.12,
    },
    certInner: {
      paddingVertical: SPACING.xl,
      paddingHorizontal: SPACING.lg,
      alignItems: 'center',
    },
    logoWrap: {
      width: 64, height: 64, borderRadius: 32,
      // Hardcoded white so the logo reads the same in light and dark theme.
      backgroundColor: '#FFFFFF',
      alignItems: 'center', justifyContent: 'center',
      borderWidth: 2, borderColor: colors.primary,
      marginBottom: SPACING.sm,
    },
    logo: { width: 52, height: 52 },
    brand: { fontSize: 20, fontWeight: FONTS.bold, letterSpacing: 2, color: colors.primary, marginBottom: 4 },
    kicker: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5, color: colors.textSecondary },
    rule: { width: '60%', height: 1, backgroundColor: colors.primary, marginVertical: SPACING.md },
    presentedTo: { fontSize: 13, color: colors.textSecondary, marginTop: SPACING.xs },
    name: { fontSize: 24, fontWeight: '700', color: colors.primaryDark, marginTop: SPACING.xs, textAlign: 'center' },
    courseTitle: { fontSize: 17, fontWeight: '600', color: colors.text, marginTop: SPACING.xs, textAlign: 'center' },
    score: { fontSize: 13, color: colors.primary, fontWeight: '600', marginTop: SPACING.sm },
    footerRow: { fontSize: 11, color: colors.textSecondary },
    tagline: { fontSize: 11, color: colors.primary, fontWeight: '600', marginTop: 4 },
  });
}

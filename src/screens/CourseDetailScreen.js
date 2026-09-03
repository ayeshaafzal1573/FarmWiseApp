import React, { useMemo } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { getCourseById, localize } from '../data/content';
import { useProgress } from '../context/ProgressContext';
import { Card, ProgressBar, Badge, SectionHeading } from '../components/UI';
import Button from '../components/Button';
import AppIcon from '../components/AppIcon';
import SpeakerButton from '../components/SpeakerButton';
import { FadeInView, AnimatedPressable } from '../components/Motion';

// cropId -> course hero photo. Falls back to the apricot orchard shot for
// crops without a real photo yet.
const HERO_IMAGE = {
  apricot: require('../images/l1-introduction.jpeg'),
  apple: require('../images/apple-crop.jpg'),
  onion: require('../images/onion-crop.jpg'),
  cattle: require('../images/cattle-crop.jpg'),
  goat: require('../images/goat-crop.jpg'),
};

// One row in the "Pests & Diseases at a Glance" reference card — pulls the
// lesson's own icon/title (so names never drift out of sync with the
// lesson itself) and adds the short summary + pest/disease tag.
function PestDiseaseRow({ entry, lesson, onPress, colors, styles, t, language, locale, isRTL }) {
  const title = localize(lesson.title, language);
  const summary = localize(entry.summary, language);
  const isPest = entry.type === 'pest';
  return (
    <AnimatedPressable onPress={onPress}>
      <View style={[styles.lessonCard, isRTL && { flexDirection: 'row-reverse' }]}>
        <View
          style={[
            styles.lessonIconBox,
            { backgroundColor: isPest ? colors.dangerBg : colors.badgeBg },
            isRTL && { marginRight: 0, marginLeft: SPACING.sm },
          ]}
        >
          <AppIcon name={lesson.icon} size={24} color={isPest ? colors.danger : colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 6 }, isRTL && { flexDirection: 'row-reverse' }]}>
            <Text style={[styles.lessonTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{title}</Text>
            <Badge
              text={isPest ? t('courseDetail.pestLabel') : t('courseDetail.diseaseLabel')}
              tone={isPest ? 'danger' : 'badge'}
              animated={false}
            />
          </View>
          <Text style={[styles.lessonMeta, { color: colors.textSecondary, textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={2}>
            {summary}
          </Text>
        </View>
        <SpeakerButton text={`${title}. ${summary}`} size="sm" language={locale} />
      </View>
    </AnimatedPressable>
  );
}

function LessonRow({ lesson, index, total, done, onPress, colors, styles, t, language, locale, isRTL }) {
  const title = localize(lesson.title, language);
  return (
    <AnimatedPressable onPress={onPress}>
      <View style={[styles.lessonCard, done && styles.lessonCardDone, isRTL && { flexDirection: 'row-reverse' }]}>
        <View style={[styles.lessonIconBox, { backgroundColor: colors.successBg }, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}>
          <AppIcon name={lesson.icon} size={24} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.lessonTitle, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}>{title}</Text>
          <Text style={[styles.lessonMeta, { color: colors.textSecondary, textAlign: isRTL ? 'right' : 'left' }]}>
            {t('courseDetail.lessonOf', { index: index + 1, total })}
          </Text>
        </View>
        <SpeakerButton text={title} size="sm" language={locale} />
      </View>
    </AnimatedPressable>
  );
}

export default function CourseDetailScreen({ route, navigation }) {
  const { colors, typography } = useTheme();
  const { t, language, locale, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { courseId } = route.params;
  const result = getCourseById(courseId);
  const { isLessonComplete, getCourseCompletion, getQuizResult } = useProgress();

  if (!result) {
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Text style={typography.body}>{t('courseDetail.notFound')}</Text>
      </SafeAreaView>
    );
  }

  const { course, cropId } = result;
  const title = localize(course.title, language);
  const description = localize(course.description, language);
  const quizTitle = localize(course.quiz.title, language);
  const pct = getCourseCompletion(course);
  const allLessonsDone = pct === 100;
  const quizResult = getQuizResult(course.quiz.id);
  const passed = quizResult && quizResult.pct >= course.quiz.passScore;
  const total = course.lessons.length;

  const heroImage = HERO_IMAGE[cropId] || require('../images/l1-introduction.jpeg');

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <FadeInView>
          <View style={styles.hero}>
            <Image source={heroImage} style={styles.heroImage} resizeMode="cover" />
            <View style={styles.heroOverlayBand1} />
            <View style={styles.heroOverlayBand2} />
            <View style={styles.heroOverlayBand3} />
            <Image source={require('../images/round-logo.png')} style={styles.watermark} resizeMode="contain" />
            <View style={styles.heroText}>
              <Text style={[styles.heroTitle, { textAlign: isRTL ? 'right' : 'left' }]}>{title}</Text>
              <Text style={[styles.heroDesc, { textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={2}>{description}</Text>
            </View>
            <View style={styles.heroSpeaker}>
              <SpeakerButton text={description} size="md" language={locale} />
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={100}>
          <View style={styles.progressWrap}>
            <ProgressBar pct={pct} height={10} />
            <Text style={styles.pctLabel}>{t('courseDetail.pctComplete', { pct })}</Text>
          </View>
        </FadeInView>

        <SectionHeading label={t('courseDetail.lessons')} isRTL={isRTL} style={styles.sectionHeading} />
        {course.lessons.map((lesson, idx) => {
          const done = isLessonComplete(lesson.id);
          return (
            <FadeInView key={lesson.id} delay={120 + idx * 50}>
              <LessonRow
                lesson={lesson}
                index={idx}
                total={total}
                done={done}
                colors={colors}
                styles={styles}
                t={t}
                language={language}
                locale={locale}
                isRTL={isRTL}
                onPress={() => navigation.navigate('Lesson', { courseId: course.id, lessonId: lesson.id })}
              />
            </FadeInView>
          );
        })}

        <SectionHeading label={t('courseDetail.quiz')} isRTL={isRTL} style={styles.sectionHeading} />
        <FadeInView delay={course.lessons.length * 50 + 80}>
          <Card style={styles.quizCard}>
            <View style={[{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm }, isRTL && { flexDirection: 'row-reverse' }]}>
              <View style={[styles.quizIconBox, isRTL && { marginRight: 0, marginLeft: SPACING.md }]}>
                <AppIcon name="quiz" size={28} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.h3, { marginTop: 1, textAlign: isRTL ? 'right' : 'left' }]}>{quizTitle}</Text>
                <Text style={[typography.caption, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {t('courseDetail.questionsCount', { count: course.quiz.questions.length })}
                </Text>
              </View>
              <SpeakerButton text={`${quizTitle}. ${t('courseDetail.questionsCount', { count: course.quiz.questions.length })}`} size="sm" language={locale} />
            </View>
            {quizResult && (
              <Text style={styles.quizResultText}>
                {t('courseDetail.lastScore', { score: quizResult.score, total: quizResult.total, pct: quizResult.pct })}
              </Text>
            )}
            <Button
              label={
                allLessonsDone
                  ? quizResult
                    ? t('courseDetail.retakeQuiz')
                    : t('courseDetail.takeQuiz')
                  : t('courseDetail.finishAllFirst')
              }
              variant="cta"
              disabled={!allLessonsDone}
              onPress={() => navigation.navigate('Quiz', { courseId: course.id })}
              style={{ marginTop: SPACING.sm }}
            />
            {passed && (
              <Button
                label={t('courseDetail.viewCertificate')}
                variant="outline"
                onPress={() => navigation.navigate('Certificate', { courseId: course.id })}
                style={{ marginTop: SPACING.sm }}
              />
            )}
          </Card>
        </FadeInView>

        {!!course.pestsDiseases?.length && (
          <>
            <SectionHeading label={t('courseDetail.pestsDiseases')} isRTL={isRTL} style={styles.sectionHeading} />
            {course.pestsDiseases.map((entry, idx) => {
              const lesson = course.lessons.find((l) => l.id === entry.lessonId);
              if (!lesson) return null;
              return (
                <FadeInView key={entry.lessonId} delay={course.lessons.length * 50 + 200 + idx * 50}>
                  <PestDiseaseRow
                    entry={entry}
                    lesson={lesson}
                    colors={colors}
                    styles={styles}
                    t={t}
                    language={language}
                    locale={locale}
                    isRTL={isRTL}
                    onPress={() => navigation.navigate('Lesson', { courseId: course.id, lessonId: lesson.id })}
                  />
                </FadeInView>
              );
            })}
          </>
        )}

        <FadeInView delay={course.lessons.length * 50 + 160} style={styles.footer}>
          <Text style={[typography.caption, { color: colors.primary, fontWeight: FONTS.bold, textAlign: 'center' }]}>
            {t('app.footerBrand')}
          </Text>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { paddingBottom: 40 },
    hero: {
      height: 190,
      position: 'relative',
      backgroundColor: colors.primary,
    },
    heroImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
    // Stacked bottom-anchored bands fake a smooth gradient (no gradient
    // lib) and keep the dark part confined to a slim strip behind the
    // text instead of covering most of the banner.
    heroOverlayBand1: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
      backgroundColor: 'rgba(0,0,0,0.08)',
    },
    heroOverlayBand2: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '36%',
      backgroundColor: 'rgba(0,0,0,0.22)',
    },
    heroOverlayBand3: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: '24%',
      backgroundColor: 'rgba(0,0,0,0.4)',
    },
    watermark: {
      position: 'absolute', top: 14, left: 16,
      width: 32, height: 32, borderRadius: 16,
      borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.8)',
      backgroundColor: '#FFFFFF',
    },
    heroText: {
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: SPACING.lg,
    },
    heroSpeaker: {
      position: 'absolute', top: 12, right: 12,
    },
    heroTitle: {
      color: '#FFFFFF', fontSize: 24, fontWeight: FONTS.bold,
      textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 5,
    },
    heroDesc: {
      color: '#E6F5F6', fontSize: 13, marginTop: 4,
      textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4,
    },
    progressWrap: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md },
    pctLabel: { fontSize: 12, color: colors.primary, fontWeight: FONTS.semibold, marginTop: 6 },
    sectionHeading: { paddingHorizontal: SPACING.lg, marginTop: SPACING.md, marginBottom: SPACING.sm },
    lessonCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.sm,
      marginHorizontal: SPACING.lg,
      marginBottom: SPACING.sm,
      shadowColor: colors.shadow,
      shadowOpacity: colors.mode === 'dark' ? 0.3 : 0.06,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 1,
    },
    lessonCardDone: { borderColor: colors.primary, borderWidth: 1.5 },
    lessonIconBox: {
      width: 46, height: 46, borderRadius: RADIUS.md,
      backgroundColor: colors.successBg,
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
    },
    lessonTitle: { fontSize: 15, fontWeight: FONTS.semibold },
    lessonMeta: { fontSize: 11, marginTop: 2 },
    quizCard: { marginHorizontal: SPACING.lg },
    quizIconBox: {
      width: 56, height: 56, borderRadius: RADIUS.md,
      backgroundColor: colors.successBg,
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md,
    },
    quizResultText: { fontSize: 12, color: colors.primary, fontWeight: '600', marginBottom: SPACING.xs },
    footer: { paddingHorizontal: SPACING.lg, marginTop: SPACING.lg },
  });
}

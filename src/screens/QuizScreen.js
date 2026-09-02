import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, ScrollView, StyleSheet, Animated, Easing } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { getCourseById, localize } from '../data/content';
import { useProgress } from '../context/ProgressContext';
import { Card } from '../components/UI';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';
import AppIcon from '../components/AppIcon';
import SpeakerButton from '../components/SpeakerButton';
import { stop } from '../utils/speech';
import { FadeInView, PopInView, AnimatedPressable } from '../components/Motion';

function QuizOption({ label, selected, onPress, colors, styles, isRTL }) {
  const anim = useRef(new Animated.Value(selected ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: selected ? 1 : 0,
      duration: 200,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();
  }, [selected, anim]);

  const borderColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.border, colors.primary] });
  const backgroundColor = anim.interpolate({ inputRange: [0, 1], outputRange: [colors.surface, colors.successBg] });

  return (
    <AnimatedPressable onPress={onPress} scaleTo={0.98}>
      <Animated.View style={[styles.option, { borderColor, backgroundColor }, isRTL && { flexDirection: 'row-reverse' }]}>
        <Text style={[styles.optionText, selected && styles.optionTextSelected, { textAlign: isRTL ? 'right' : 'left' }]}>{label}</Text>
        <View style={[styles.check, selected && styles.checkSelected]}>
          {selected && <AppIcon name="checkmark" size={16} color={colors.textOnPrimary} />}
        </View>
      </Animated.View>
    </AnimatedPressable>
  );
}

export default function QuizScreen({ route, navigation }) {
  const { colors, typography } = useTheme();
  const { t, language, locale, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { courseId } = route.params;
  const result = getCourseById(courseId);
  const { recordQuizScore } = useProgress();

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(null);

  const cardAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    cardAnim.setValue(0);
    Animated.timing(cardAnim, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [current, cardAnim]);

  const { course } = result || {};
  const { quiz } = course || {};
  const question = quiz?.questions?.[current];
  const total = quiz?.questions?.length || 0;
  const questionText = question ? localize(question.question, language) : '';
  const optionTexts = question ? localize(question.options, language) : [];

  // Reading aloud only ever starts from the SpeakerButton next to the
  // question — never automatically. Stop any in-progress speech when the
  // question changes (or the screen unmounts) so it doesn't talk over the
  // next one.
  useEffect(() => {
    return () => stop();
  }, [current]);

  const handleSelect = (i) => {
    setSelected(i);
    setError('');
  };

  const handleNext = () => {
    if (selected === null) {
      setError(t('quiz.selectFirst'));
      return;
    }
    const nextAnswers = { ...answers, [question.id]: selected };
    setAnswers(nextAnswers);

    if (current + 1 < total) {
      setCurrent(current + 1);
      setSelected(nextAnswers[quiz.questions[current + 1].id] ?? null);
      setError('');
    } else {
      let score = 0;
      quiz.questions.forEach((q) => {
        if (nextAnswers[q.id] === q.correctIndex) score += 1;
      });
      const pct = recordQuizScore(quiz.id, score, total);
      setFinalScore({ score, total, pct });
      setFinished(true);
    }
  };

  const handleBack = () => {
    if (current === 0) {
      navigation.goBack();
      return;
    }
    setCurrent(current - 1);
    setSelected(answers[quiz.questions[current - 1].id] ?? null);
    setError('');
  };

  if (!result) {
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Text style={typography.body}>{t('quiz.notFound')}</Text>
      </SafeAreaView>
    );
  }

  if (finished && finalScore) {
    const passed = finalScore.pct >= quiz.passScore;
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <View style={styles.resultContainer}>
          <PopInView fromScale={0.4} style={styles.resultEmojiWrap}>
            <AppIcon name={passed ? 'trophy' : 'book'} size={80} color={colors.primary} />
          </PopInView>
          <FadeInView delay={180}>
            <Text style={[typography.h1, { fontSize: 24 }]}>{passed ? t('quiz.wellDone') : t('quiz.keepPracticing')}</Text>
          </FadeInView>
          <FadeInView delay={260}>
            <Text style={[typography.h2, styles.resultScore]}>
              {t('quiz.scoreLine', { score: finalScore.score, total: finalScore.total, pct: finalScore.pct })}
            </Text>
          </FadeInView>
          <FadeInView delay={340}>
            <Text style={[typography.body, styles.resultNote]}>
              {passed ? t('quiz.passedNote') : t('quiz.failNote', { passScore: quiz.passScore })}
            </Text>
          </FadeInView>
          <FadeInView delay={400}>
            <BrandLogo size="small" style={styles.resultBrand} />
          </FadeInView>
          <FadeInView delay={420} style={{ width: '100%' }}>
            {passed && (
              <Button
                label={t('courseDetail.viewCertificate')}
                variant="cta"
                onPress={() => navigation.navigate('Certificate', { courseId })}
                style={{ marginTop: SPACING.xl, width: '100%' }}
              />
            )}
            <Button
              label={t('lesson.backToCourse')}
              variant={passed ? 'outline' : 'primary'}
              onPress={() => navigation.navigate('CourseDetail', { courseId })}
              style={{ marginTop: passed ? SPACING.sm : SPACING.xl, width: '100%' }}
            />
          </FadeInView>
        </View>
      </SafeAreaView>
    );
  }

  const cardTranslate = cardAnim.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.progressRow}>
          {quiz.questions.map((q, i) => {
            const isDone = answers[q.id] !== undefined;
            const isCurrent = i === current;
            return (
              <View
                key={q.id}
                style={[
                  styles.progressDot,
                  isDone && styles.progressDotDone,
                  isCurrent && styles.progressDotCurrent,
                ]}
              />
            );
          })}
        </View>
        <Text style={[typography.caption, styles.progressLabel]}>{t('quiz.questionOf', { current: current + 1, total })}</Text>

        <Animated.View style={{ opacity: cardAnim, transform: [{ translateY: cardTranslate }] }}>
          <Card style={styles.questionCard}>
            <View style={[styles.questionHeader, isRTL && { flexDirection: 'row-reverse' }]}>
              <Text style={[typography.h3, styles.question, { textAlign: isRTL ? 'right' : 'left' }]}>{questionText}</Text>
              <SpeakerButton text={questionText} size="sm" language={locale} />
            </View>
            {optionTexts.map((opt, i) => (
              <QuizOption
                key={i}
                label={opt}
                selected={selected === i}
                onPress={() => handleSelect(i)}
                colors={colors}
                styles={styles}
                isRTL={isRTL}
              />
            ))}
            {!!error && (
              <FadeInView delay={0} duration={200} distance={-4}>
                <Text style={styles.error}>{error}</Text>
              </FadeInView>
            )}
          </Card>
        </Animated.View>

        <View style={styles.navRow}>
          <Button label={t('quiz.back')} variant="outline" onPress={handleBack} style={{ flex: 1, marginRight: SPACING.sm }} />
          <Button
            label={current + 1 === total ? t('quiz.submit') : t('quiz.next')}
            variant="cta"
            onPress={handleNext}
            style={{ flex: 1, marginLeft: SPACING.sm }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { padding: SPACING.lg, paddingBottom: 48 },
    progressRow: { flexDirection: 'row', gap: 8, marginBottom: 6 },
    progressDot: {
      width: 18, height: 10, borderRadius: 5, flex: 1,
      backgroundColor: colors.border,
    },
    progressDotDone: { backgroundColor: colors.primary },
    progressDotCurrent: { backgroundColor: colors.primary, transform: [{ scaleY: 1.3 }] },
    progressLabel: { marginBottom: SPACING.md },
    questionCard: { marginBottom: SPACING.lg },
    questionHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm, marginBottom: SPACING.md },
    question: { flex: 1, fontSize: 18, lineHeight: 25 },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginBottom: SPACING.sm,
      minHeight: 56,
    },
    optionText: { fontSize: 15, color: colors.text, flex: 1, paddingRight: SPACING.sm },
    optionTextSelected: { color: colors.primaryDark, fontWeight: FONTS.semibold },
    check: {
      width: 26, height: 26, borderRadius: 13,
      borderWidth: 2, borderColor: colors.border,
      alignItems: 'center', justifyContent: 'center',
    },
    checkSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
    error: { color: colors.danger, fontSize: 13, marginTop: 4 },
    navRow: { flexDirection: 'row', marginTop: SPACING.sm },
    resultContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
    resultEmojiWrap: { marginBottom: SPACING.md },
    resultScore: { marginTop: SPACING.sm },
    resultNote: { color: colors.textSecondary, textAlign: 'center', marginTop: SPACING.md },
    resultBrand: { marginTop: SPACING.lg },
  });
}

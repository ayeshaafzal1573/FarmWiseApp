import React, { useEffect, useMemo } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import Text from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { getCourseById, localize } from '../data/content';
import { useProgress } from '../context/ProgressContext';
import { Card, Badge } from '../components/UI';
import Button from '../components/Button';
import AppIcon from '../components/AppIcon';
import SpeakerButton from '../components/SpeakerButton';
import { stop } from '../utils/speech';
import { FadeInView, PopInView, AnimatedPressable } from '../components/Motion';

// Keyed by `${courseId}/${lessonId}` rather than lessonId alone — several
// courses each have their own "l1" lesson, so a plain lessonId key would
// collide between e.g. the apricot intro and the apple scab lesson.
const LESSON_IMAGES = {
  'apricot-pests-diseases/l1': require('../images/l1-introduction.jpeg'),
  'apricot-pests-diseases/l1b': require('../images/l1b-major-pests-overview.jpeg'),
  'apricot-pests-diseases/l2': require('../images/l2-flat-headed-borer.jpeg'),
  'apricot-pests-diseases/l3': require('../images/l3-shot-hole-borer.jpeg'),
  'apricot-pests-diseases/l4': require('../images/l4-round-headed-borer.jpeg'),
  'apricot-pests-diseases/l5': require('../images/l5-where-borers-attack.jpeg'),
  'apricot-pests-diseases/l6': require('../../assets/lesson-l6.png'), // no real photo supplied yet
  'apricot-pests-diseases/l7': require('../images/l7-shot-hole-disease.jpeg'),
  'apricot-pests-diseases/l8': require('../images/l8-limb-dieback.jpeg'),
  'apricot-pests-diseases/l9': require('../images/l9-key-takeaways.jpeg'),
  'apple-scab/l1': require('../images/apple-crop.jpg'),
  'onion-downy-mildew/l1': require('../images/onion-crop.jpg'),
  'cattle-respiratory/l1': require('../images/cattle-crop.jpg'),
  'goat-mange/l1': require('../images/goat-crop.jpg'),
};

function PointRow({ line, index, total, colors, styles, locale, isRTL }) {
  if (line === '') return <View style={{ height: SPACING.md }} />;
  const isBullet = /^[•\-–|0-9][\.\)]?\s/.test(line) || line.startsWith('•') || line.startsWith('-');
  const norm = line.replace(/^[•\-–|]?\s*(\d[\.\)])?\s*/, '');
  const stepNum = index + 1;
  return (
    <View style={[styles.pointRow, isRTL && { flexDirection: 'row-reverse' }]}>
      <View style={[styles.pointCircle, { backgroundColor: isBullet ? colors.primary : colors.cta }, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}>
        <Text style={styles.pointNum}>{stepNum}</Text>
      </View>
      <Text style={[styles.pointText, { textAlign: isRTL ? 'right' : 'left', writingDirection: isRTL ? 'rtl' : 'ltr' }]}>{norm}</Text>
      <SpeakerButton text={norm} size="sm" language={locale} style={styles.pointSpeaker} />
    </View>
  );
}

export default function LessonScreen({ route, navigation }) {
  const { colors, typography } = useTheme();
  const { t, language, locale, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { courseId, lessonId } = route.params;
  const result = getCourseById(courseId);
  const { isLessonComplete, markLessonComplete } = useProgress();

  const { course } = result || {};
  const idx = course ? course.lessons.findIndex((l) => l.id === lessonId) : 0;
  const lesson = course?.lessons[idx];
  const nextLesson = course?.lessons[idx + 1];
  const done = lesson ? isLessonComplete(lesson.id) : false;
  const lessonImage = lesson ? (LESSON_IMAGES[`${courseId}/${lesson.id}`] || require('../../assets/course-apricot.png')) : require('../../assets/course-apricot.png');

  const title = lesson ? localize(lesson.title, language) : '';
  const body = lesson ? localize(lesson.body, language) : [];
  const fullLessonText = lesson ? `${title}. ${body.join('. ')}` : '';

  // Reading aloud only ever starts from a SpeakerButton tap — never
  // automatically. Still stop any in-progress speech when leaving this
  // lesson (or switching to a different one) so it doesn't keep talking
  // over the next screen.
  useEffect(() => {
    return () => stop();
  }, [lessonId]);

  const handleComplete = () => {
    markLessonComplete(lesson.id);
    stop();
    if (nextLesson) {
      navigation.replace('Lesson', { courseId, lessonId: nextLesson.id });
    } else {
      navigation.goBack();
    }
  };

  if (!result) {
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Text style={typography.body}>{t('lesson.notFound')}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container} key={lesson.id}>
        <PopInView delay={30} fromScale={0.94} style={styles.imageWrap}>
          <Image source={lessonImage} style={styles.lessonImage} resizeMode="cover" />
          <Image source={require('../images/round-logo.png')} style={styles.watermark} resizeMode="contain" />
          <View style={[styles.imageLabel, isRTL && { flexDirection: 'row-reverse' }]}>
            <AppIcon name={lesson.icon} size={22} color="#FFFFFF" style={{ marginRight: isRTL ? 0 : SPACING.sm, marginLeft: isRTL ? SPACING.sm : 0 }} />
            <Text style={[typography.caption, styles.imageLabelText]}>
              {t('courseDetail.lessonOf', { index: idx + 1, total: course.lessons.length })}
            </Text>
          </View>
        </PopInView>

        <FadeInView delay={100} style={styles.headerWrap}>
          <View style={[styles.titleRow, isRTL && { flexDirection: 'row-reverse' }]}>
            <Text style={[typography.h1, styles.title, { textAlign: isRTL ? 'right' : 'left' }]}>{title}</Text>
            <SpeakerButton text={fullLessonText} size="lg" language={locale} />
          </View>
          {done && <Badge text={t('lesson.completed')} tone="success" />}
        </FadeInView>

        <FadeInView delay={180} style={{ marginTop: SPACING.md }}>
          <Card style={styles.bodyCard}>
            {body.map((line, i) => (
              <PointRow key={i} line={line} index={i} total={body.length} colors={colors} styles={styles} locale={locale} isRTL={isRTL} />
            ))}
          </Card>
        </FadeInView>

        <FadeInView delay={240}>
          <Button
            label={done ? (nextLesson ? t('lesson.next') : t('lesson.backToCourse')) : t('lesson.markComplete')}
            variant={done ? 'primary' : 'cta'}
            onPress={handleComplete}
            style={{ marginTop: SPACING.lg, height: 56 }}
          />
        </FadeInView>

        <FadeInView delay={320} style={styles.footer}>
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
    container: { padding: SPACING.lg, paddingBottom: 48 },
    imageWrap: {
      borderRadius: RADIUS.xl,
      overflow: 'hidden',
      position: 'relative',
      shadowColor: colors.shadow,
      shadowOpacity: 0.15,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 7 },
      elevation: 4,
    },
    lessonImage: {
      width: '100%',
      height: 200,
    },
    watermark: {
      position: 'absolute', top: 10, left: 10,
      width: 30, height: 30, borderRadius: 15,
      borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.85)',
      backgroundColor: '#FFFFFF',
    },
    imageLabel: {
      position: 'absolute', left: 0, right: 0, bottom: 0,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(22,157,171,0.92)',
      paddingHorizontal: SPACING.md,
      paddingVertical: 12,
    },
    imageLabelText: { color: '#FFFFFF', fontWeight: FONTS.semibold },
    headerWrap: { marginTop: SPACING.md, alignItems: 'flex-start' },
    titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: SPACING.sm },
    title: { flex: 1, marginBottom: SPACING.sm, fontSize: 24 },
    bodyCard: { marginBottom: SPACING.sm },
    pointRow: {
      flexDirection: 'row',
      marginBottom: SPACING.md,
      alignItems: 'flex-start',
    },
    pointCircle: {
      width: 34, height: 34, borderRadius: 17,
      alignItems: 'center', justifyContent: 'center',
      marginRight: SPACING.sm,
      marginTop: 1,
    },
    pointNum: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: FONTS.bold,
    },
    pointText: {
      flex: 1,
      fontSize: 17,
      lineHeight: 26,
      color: colors.text,
    },
    pointSpeaker: { marginTop: 4 },
    footer: { marginTop: SPACING.md },
  });
}

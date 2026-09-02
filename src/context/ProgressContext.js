import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSES } from '../data/content';

const ProgressContext = createContext(null);
const STORAGE_KEY = '@farmwise/progress';

// Shape: { completedLessons: { [lessonId]: true }, quizScores: { [quizId]: { score, total, pct, date } } }
const EMPTY_STATE = { completedLessons: {}, quizScores: {} };

// Badge metadata — unlock conditions are computed in getAchievements() below.
// Title/description are translated (achv.<id>.title / .description in
// src/i18n/translations.js) rather than stored here, so this list only
// carries language-independent data.
export const ACHIEVEMENTS = [
  { id: 'first-lesson', icon: '🌱' },
  { id: 'halfway', icon: '📖' },
  { id: 'course-complete', icon: '✅' },
  { id: 'quiz-whiz', icon: '🧠' },
  { id: 'perfect-score', icon: '💯' },
  { id: 'dedicated', icon: '🏆' },
];

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(EMPTY_STATE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setProgress(JSON.parse(raw));
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (next) => {
    setProgress(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore — non-fatal for MVP
    }
  };

  const markLessonComplete = (lessonId) => {
    const next = {
      ...progress,
      completedLessons: { ...progress.completedLessons, [lessonId]: true },
    };
    persist(next);
  };

  const isLessonComplete = (lessonId) => !!progress.completedLessons[lessonId];

  const recordQuizScore = (quizId, score, total) => {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const next = {
      ...progress,
      quizScores: {
        ...progress.quizScores,
        [quizId]: { score, total, pct, date: new Date().toISOString() },
      },
    };
    persist(next);
    return pct;
  };

  const getQuizResult = (quizId) => progress.quizScores[quizId] || null;

  // Course-level completion % across all lessons in that course
  const getCourseCompletion = (course) => {
    const total = course.lessons.length;
    if (total === 0) return 0;
    const done = course.lessons.filter((l) => isLessonComplete(l.id)).length;
    return Math.round((done / total) * 100);
  };

  // Overall stats across every course in every crop (for Progress screen)
  const getOverallStats = () => {
    let totalLessons = 0;
    let doneLessons = 0;
    let quizzesTaken = 0;
    let quizPctSum = 0;

    Object.keys(COURSES).forEach((cropId) => {
      COURSES[cropId].forEach((course) => {
        totalLessons += course.lessons.length;
        doneLessons += course.lessons.filter((l) => isLessonComplete(l.id)).length;
        const qr = getQuizResult(course.quiz.id);
        if (qr) {
          quizzesTaken += 1;
          quizPctSum += qr.pct;
        }
      });
    });

    return {
      totalLessons,
      doneLessons,
      lessonPct: totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0,
      quizzesTaken,
      avgQuizPct: quizzesTaken > 0 ? Math.round(quizPctSum / quizzesTaken) : 0,
    };
  };

  const resetProgress = () => persist(EMPTY_STATE);

  // Badges are pure derivations of existing progress data — no separate
  // "unlocked" flags to keep in sync, same `persist()` seam as everything
  // else, so a badge can never show unlocked while its underlying progress
  // says otherwise.
  const getAchievements = () => {
    const anyLessonDone = Object.keys(progress.completedLessons).length > 0;
    let anyHalfway = false;
    let anyCourseComplete = false;
    let anyQuizPass = false;
    let anyPerfectScore = false;
    let anyDedicated = false;

    Object.keys(COURSES).forEach((cropId) => {
      COURSES[cropId].forEach((course) => {
        const pct = getCourseCompletion(course);
        if (pct >= 50) anyHalfway = true;
        if (pct === 100) anyCourseComplete = true;

        const qr = progress.quizScores[course.quiz.id];
        if (qr) {
          if (qr.pct >= course.quiz.passScore) anyQuizPass = true;
          if (qr.pct === 100) anyPerfectScore = true;
          if (pct === 100 && qr.pct >= course.quiz.passScore) anyDedicated = true;
        }
      });
    });

    const unlockedById = {
      'first-lesson': anyLessonDone,
      halfway: anyHalfway,
      'course-complete': anyCourseComplete,
      'quiz-whiz': anyQuizPass,
      'perfect-score': anyPerfectScore,
      dedicated: anyDedicated,
    };

    return ACHIEVEMENTS.map((a) => ({ ...a, unlocked: !!unlockedById[a.id] }));
  };

  return (
    <ProgressContext.Provider
      value={{
        loading,
        markLessonComplete,
        isLessonComplete,
        recordQuizScore,
        getQuizResult,
        getCourseCompletion,
        getOverallStats,
        getAchievements,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}

import React, { useMemo } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './AppText';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAttendance } from '../context/AttendanceContext';
import { formatDate } from '../utils/formatDate';
import { AnimatedPressable, PopInView } from './Motion';

export default function AttendanceCard() {
  const { colors } = useTheme();
  const { t, locale, isRTL } = useLanguage();
  const { markedToday, todayTime, markAttendance } = useAttendance();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const dateStr = formatDate(new Date(), locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <PopInView delay={200}>
      <AnimatedPressable
        onPress={() => !markedToday && markAttendance()}
        disabled={markedToday}
        style={styles.card}
      >
        <View style={[styles.row, isRTL && { flexDirection: 'row-reverse' }]}>
          <View style={[styles.iconChip, isRTL && { marginRight: 0, marginLeft: SPACING.md }]}>
            <Image
              source={require('../../assets/attendance-icon.png')}
              style={styles.icon}
              resizeMode="contain"
            />
          </View>
          <View style={styles.textWrap}>
            <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
              {markedToday ? t('attendance.marked') : t('attendance.mark')}
            </Text>
            <Text style={[styles.date, { textAlign: isRTL ? 'right' : 'left' }]}>{dateStr}</Text>
            {markedToday && todayTime && (
              <Text style={[styles.time, { textAlign: isRTL ? 'right' : 'left' }]}>{t('attendance.checkedIn', { time: todayTime })}</Text>
            )}
          </View>
          {!markedToday && (
            <View style={styles.button}>
              <Ionicons name="checkmark" size={28} color={colors.textOnPrimary} />
            </View>
          )}
        </View>
      </AnimatedPressable>
    </PopInView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.xl,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
      marginBottom: SPACING.xl,
      shadowColor: colors.shadow,
      shadowOpacity: 0.08,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconChip: {
      width: 60,
      height: 60,
      borderRadius: RADIUS.md,
      backgroundColor: colors.successBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: SPACING.md,
    },
    icon: {
      width: 40,
      height: 40,
      borderRadius: 10,
    },
    textWrap: { flex: 1 },
    label: {
      fontSize: 16,
      fontWeight: FONTS.bold,
      color: colors.text,
      letterSpacing: -0.1,
    },
    date: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 3,
    },
    time: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: FONTS.semibold,
      marginTop: 4,
    },
    button: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

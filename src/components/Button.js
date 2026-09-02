import React, { useRef } from 'react';
import { StyleSheet, ActivityIndicator, Animated, Pressable } from 'react-native';
import Text from './AppText';
import { RADIUS, SPACING } from '../theme';
import { useTheme } from '../context/ThemeContext';

// variant: 'primary' | 'cta' | 'outline'
// Primary = company teal, CTA = light aqua, Outline = white w/ teal border
export default function Button({ label, onPress, variant = 'primary', disabled = false, loading = false, style }) {
  const { colors } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const bg = disabled
    ? colors.disabled
    : variant === 'cta'
    ? colors.cta
    : variant === 'outline'
    ? colors.surface
    : colors.primary;

  const textColor = disabled
    ? colors.disabledText
    : variant === 'cta'
    ? colors.textOnCta
    : variant === 'outline'
    ? colors.primary
    : colors.textOnPrimary;

  const pressIn = () =>
    !disabled && Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50, bounciness: 0 }).start();
  const pressOut = () =>
    !disabled && Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 8 }).start();

  return (
    <Pressable onPress={onPress} disabled={disabled || loading} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View
        style={[
          styles.button,
          { backgroundColor: bg, borderWidth: variant === 'outline' ? 1.5 : 0, borderColor: colors.primary },
          !disabled && variant !== 'outline' ? { ...styles.shadow, shadowColor: colors.shadow } : null,
          style,
          { transform: [{ scale }] },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <Text style={[styles.label, { color: textColor }]}>
            {variant === 'cta' ? ` ${label}` : label}
          </Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  shadow: {
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  label: { fontSize: 16, fontWeight: '700' },
});

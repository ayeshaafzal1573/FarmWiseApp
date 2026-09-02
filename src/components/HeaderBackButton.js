import React from 'react';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { AnimatedPressable } from './Motion';

// Teal-branded back control for stack headers — round tap target, chevron
// icon from the icon set in company teal.
export default function HeaderBackButton({ onPress }) {
  const { colors } = useTheme();
  return (
    <AnimatedPressable
      onPress={onPress}
      scaleTo={0.88}
      style={[styles.wrap, { backgroundColor: colors.surfaceAlt }]}
      accessibilityLabel="Go back"
      accessibilityRole="button"
    >
      <Ionicons name="chevron-back" size={22} color={colors.primary} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -4,
    borderWidth: 1,
    borderColor: 'rgba(22,157,171,0.2)',
  },
});
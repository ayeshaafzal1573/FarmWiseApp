import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { AnimatedPressable } from './Motion';
import { speak, stop, onSpeakingChange } from '../utils/speech';

let _seq = 0;

// Play/pause toggle that reads `text` aloud via expo-speech.
// Only ever plays on a user tap — never auto-starts — and only *this*
// button shows as active while it (specifically) is the one talking, so
// several speaker buttons on one screen never all light up together.
// size="sm"  → small inline speaker (per-point / per-option)
// size="md"  → medium (section)
// size="lg"  → big prominent button (full lesson listen)
export default function SpeakerButton({ text, size = 'md', label, language, style }) {
  const { colors } = useTheme();
  const id = useRef(`sb-${++_seq}`).current;
  const [speakingId, setSpeakingId] = useState(null);
  const active = speakingId === id;

  useEffect(() => {
    return onSpeakingChange(setSpeakingId);
  }, []);

  const iconSize = size === 'lg' ? 28 : size === 'md' ? 22 : 16;
  const wrapSize = size === 'lg' ? 64 : size === 'md' ? 40 : 30;

  const onPress = () => {
    if (active) {
      stop();
    } else if (text) {
      speak(text, language, id);
    }
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      scaleTo={0.92}
      style={[
        styles.wrap,
        {
          width: wrapSize,
          height: wrapSize,
          borderRadius: wrapSize / 2,
          backgroundColor: active ? colors.primary : colors.surfaceAlt,
          borderWidth: 1.5,
          borderColor: active ? colors.primary : colors.border,
        },
        style,
      ]}
      accessibilityLabel={active ? 'Stop reading' : 'Read aloud'}
      accessibilityRole="button"
    >
      <Ionicons
        name={active ? 'pause' : 'volume-high'}
        size={iconSize}
        color={active ? colors.textOnPrimary : colors.primary}
      />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

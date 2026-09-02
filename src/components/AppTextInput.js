import React from 'react';
import { TextInput } from 'react-native';

// See AppText.js — same reasoning, for text inputs.
export default function AppTextInput(props) {
  return <TextInput {...props} allowFontScaling={false} maxFontSizeMultiplier={1} />;
}

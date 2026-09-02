import React from 'react';
import { Text } from 'react-native';

// Drop-in replacement for RN's <Text> that always ignores the device's
// system font-size ("larger text" accessibility) setting. RN's Text reads
// `allowFontScaling` straight off its own props on every render — it does
// NOT consult `Text.defaultProps` (and React 19 no longer merges
// defaultProps into function components at all), so the old
// `Text.defaultProps.maxFontSizeMultiplier = ...` trick in fontScaling.js
// was a silent no-op. Forcing it here, after any caller-supplied props,
// guarantees the app's type scale stays fixed no matter how large the
// user's phone font is set.
export default function AppText(props) {
  return <Text {...props} allowFontScaling={false} maxFontSizeMultiplier={1} />;
}

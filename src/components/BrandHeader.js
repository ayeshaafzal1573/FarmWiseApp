import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Text from './AppText';
import { useTheme } from '../context/ThemeContext';

export default function BrandHeader({ title, style }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <Image
        source={require('../images/round-logo.png')}
        style={[styles.logo, { borderColor: colors.border }]}
        resizeMode="contain"
      />
      <View style={styles.textWrap}>
        <Text style={[styles.brand, { color: colors.primary }]}>Farm Business School</Text>
        {title && <Text style={[styles.title, { color: colors.text }]}>{title}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    marginRight: 12,
    // Hardcoded white so the logo reads the same in light and dark theme.
    backgroundColor: '#FFFFFF',
  },
  textWrap: { flex: 1 },
  brand: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    marginTop: 2,
    letterSpacing: -0.3,
  },
});

import React, { useMemo, useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import Text from '../components/AppText';
import TextInput from '../components/AppTextInput';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SPACING, RADIUS, FONTS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import BrandLogo from '../components/BrandLogo';
import AppIcon from '../components/AppIcon';
import { FadeInView, PopInView } from '../components/Motion';

// CNIC (Pakistani national ID) as-you-type formatting: 5 digits, 7 digits,
// 1 digit, dash-separated — e.g. 42101-1234567-1.
function formatCNIC(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 13);
  const part1 = digits.slice(0, 5);
  const part2 = digits.slice(5, 12);
  const part3 = digits.slice(12, 13);
  return [part1, part2, part3].filter(Boolean).join('-');
}

export default function LoginScreen() {
  const { colors, typography, isDark } = useTheme();
  const { t, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [cnic, setCnic] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!name.trim() || !cnic.trim() || !password.trim()) {
      setError(t('login.errorRequired'));
      return;
    }
    if (cnic.replace(/\D/g, '').length !== 13) {
      setError(t('login.errorInvalidCnic'));
      return;
    }
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    await login({ name, cnic });
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          {/* Hero/illustration band */}
          <View style={styles.hero}>
            <Image source={require('../../assets/login-bg.jpeg')} style={styles.heroImage} resizeMode="cover" />
            <View style={styles.heroOverlay} />
            <View style={styles.heroContent}>
              <PopInView delay={60} fromScale={0.7}>
                <View style={styles.logoBadge}>
                  <Image source={require('../images/round-logo.png')} style={styles.logoImage} resizeMode="contain" />
                </View>
              </PopInView>
              <FadeInView delay={200}>
                <Text style={styles.appName}>Farm Business School</Text>
                <Text style={styles.tagline}>{t('app.tagline')}</Text>
              </FadeInView>
            </View>
          </View>

          {/* Form card */}
          <FadeInView delay={340} style={styles.formCard}>
            <View style={styles.formHandle} />

            <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left', marginTop: 0 }]}>{t('login.fullName')}</Text>
            <View style={[styles.inputWrap, isRTL && { flexDirection: 'row-reverse' }]}>
              <AppIcon name="person" size={18} color={colors.textSecondary} style={[styles.inputIcon, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]} />
              <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder={t('login.namePlaceholder')}
                placeholderTextColor={colors.textSecondary}
                value={name}
                onChangeText={setName}
                keyboardAppearance={isDark ? 'dark' : 'light'}
              />
            </View>

            <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('login.cnic')}</Text>
            <View style={[styles.inputWrap, isRTL && { flexDirection: 'row-reverse' }]}>
              <AppIcon name="card" size={18} color={colors.textSecondary} style={[styles.inputIcon, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]} />
              <TextInput
                style={[styles.input, { textAlign: 'left' }]}
                placeholder={t('login.cnicPlaceholder')}
                placeholderTextColor={colors.textSecondary}
                value={cnic}
                onChangeText={(v) => setCnic(formatCNIC(v))}
                keyboardType="number-pad"
                maxLength={15}
                keyboardAppearance={isDark ? 'dark' : 'light'}
              />
            </View>

            <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{t('login.password')}</Text>
            <View style={[styles.inputWrap, isRTL && { flexDirection: 'row-reverse' }]}>
              <AppIcon name="lock-closed" size={18} color={colors.textSecondary} style={[styles.inputIcon, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]} />
              <TextInput
                style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
                placeholder={t('login.passwordPlaceholder')}
                placeholderTextColor={colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                secureTextEntry
                keyboardAppearance={isDark ? 'dark' : 'light'}
              />
            </View>

            {!!error && (
              <FadeInView delay={0} distance={-6} duration={220}>
                <Text style={styles.error}>{error}</Text>
              </FadeInView>
            )}

            <Button label={t('login.button')} onPress={handleLogin} loading={loading} style={{ width: '100%', marginTop: SPACING.md }} />
          </FadeInView>

          {/* Footer branding */}
          <FadeInView delay={480} style={styles.footer}>
            <BrandLogo size="small" />
            <Text style={styles.footerNote}>{t('login.demoNote')}</Text>
          </FadeInView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    container: { flexGrow: 1 },
    hero: {
      height: 280,
      position: 'relative',
      backgroundColor: colors.primary,
    },
    heroImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
    heroOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.28)',
    },
    heroContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 40,
    },
    logoBadge: {
      width: 104,
      height: 104,
      borderRadius: 52,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: SPACING.md,
      shadowColor: '#000',
      shadowOpacity: 0.25,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
    },
    logoImage: { width: 88, height: 88 },
    appName: { color: '#FFFFFF', fontSize: 26, fontWeight: FONTS.bold, letterSpacing: 0.5 },
    tagline: { color: 'rgba(255,255,255,0.92)', fontSize: 13, marginTop: 4, textAlign: 'center', paddingHorizontal: 10 },
    formCard: {
      backgroundColor: colors.surface,
      marginTop: -24,
      borderTopLeftRadius: RADIUS.xl,
      borderTopRightRadius: RADIUS.xl,
      padding: SPACING.lg,
      paddingTop: SPACING.sm,
      minHeight: 320,
      shadowColor: colors.shadow,
      shadowOpacity: 0.1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: -4 },
      elevation: 6,
    },
    formHandle: {
      width: 40, height: 4, borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: 'center',
      marginBottom: SPACING.md,
    },
    label: { fontSize: 13, fontWeight: FONTS.semibold, color: colors.text, marginTop: SPACING.md, marginBottom: 6 },
    inputWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.lg,
      paddingHorizontal: SPACING.md,
    },
    inputIcon: { marginRight: SPACING.sm },
    input: {
      flex: 1,
      paddingVertical: 14,
      fontSize: 15,
      color: colors.text,
    },
    error: { color: colors.danger, fontSize: 13, marginTop: SPACING.sm },
    footer: { alignItems: 'center', paddingVertical: SPACING.lg },
    footerNote: { fontSize: 11, color: colors.textSecondary, marginTop: SPACING.sm },
  });
}

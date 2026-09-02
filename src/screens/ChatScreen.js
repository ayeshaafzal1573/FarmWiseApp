import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, FlatList, StyleSheet, Image, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import Text from '../components/AppText';
import TextInput from '../components/AppTextInput';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADIUS } from '../theme';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { TypingDots, AnimatedPressable } from '../components/Motion';

// MVP "training" — no real backend/LLM, so instead of a flat rotation of
// generic replies, match the farmer's message against keywords (in all
// four supported languages, since they may type in any of them) drawn
// from the actual apricot course content, and answer with the specific,
// relevant lesson pointer. Falls back to a generic reply only when
// nothing matches.
const TOPIC_KEYWORDS = {
  greeting: ['hello', 'hi ', 'hey', 'salam', 'assalam', 'السلام', 'سلام'],
  thanks: ['thank', 'thanks', 'shukriya', 'شکریہ', 'شكرا', 'مننه', 'ممنون'],
  borer: [
    'borer', 'hole in', 'holes in the trunk', 'frass', 'sawdust', 'tunnel',
    'بورر', 'سوراخ', 'چھید', 'کیڑا', 'کیڑے', 'حفار', 'سوري کوونکی', 'سوري',
  ],
  shotHole: [
    'shot hole', 'shot-hole', 'leaf spot', 'spots on leaves', 'spotted leaves',
    'دھبے', 'داغ', 'پتوں میں سوراخ', 'بقع', 'داغونه',
  ],
  dieback: [
    'wilt', 'wilting', 'dying branch', 'dieback', 'die back', 'gum', 'gumming',
    'مرجھا', 'سوکھ', 'شاخ خشک', 'ذبول', 'صمغ', 'وچېدل',
  ],
  prevention: [
    'prevent', 'protect', 'spray', 'pesticide', 'medicine', 'treatment', 'control',
    'بچاؤ', 'دوا', 'سپرے', 'علاج', 'وقاية', 'مبيد', 'مخنیوی', 'درمل',
  ],
};

function matchTopic(text) {
  const lower = text.toLowerCase();
  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k.toLowerCase()))) return topic;
  }
  return null;
}

// A single chat bubble that fades + slides in on mount — new messages
// arrive with a bit of life instead of just popping into the list.
function ChatBubble({ item, colors, styles, isRTL }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 8, tension: 60 }).start();
  }, [anim]);

  const isUser = item.from === 'user';
  // In RTL layouts the user's own messages sit on the leading (left) edge.
  const isTrailing = isRTL ? !isUser : isUser;
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });
  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [isTrailing ? 16 : -16, 0] });

  return (
    <Animated.View
      style={[
        styles.bubbleRow,
        isTrailing && styles.bubbleRowUser,
        { opacity: anim, transform: [{ translateY }, { translateX }] },
      ]}
    >
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleExpert]}>
        <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser, { textAlign: isRTL ? 'right' : 'left', writingDirection: isRTL ? 'rtl' : 'ltr' }]}>{item.text}</Text>
      </View>
    </Animated.View>
  );
}

export default function ChatScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const { t, isRTL } = useLanguage();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const initialMessages = useMemo(() => [{ id: 'm1', from: 'expert', text: t('chat.greeting') }], [t]);
  const autoReplies = useMemo(
    () => [t('chat.reply1'), t('chat.reply2'), t('chat.reply3'), t('chat.reply4')],
    [t]
  );

  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [expertTyping, setExpertTyping] = useState(false);
  const listRef = useRef(null);
  const replyIndex = useRef(0);

  // Re-seed the greeting when the language changes so an untouched chat
  // switches with the rest of the UI instead of staying stuck in the old language.
  useEffect(() => {
    setMessages((prev) => (prev.length === 1 && prev[0].id === 'm1' ? initialMessages : prev));
  }, [initialMessages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg = { id: `u-${Date.now()}`, from: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setExpertTyping(true);

    // Simulate expert typing, then answer with the best matching topic —
    // falling back to a generic rotating reply if nothing matches (mock —
    // no real backend/LLM).
    setTimeout(() => {
      const topic = matchTopic(text);
      let reply;
      if (topic) {
        reply = t(`chat.topic.${topic}`);
      } else {
        reply = autoReplies[replyIndex.current % autoReplies.length];
        replyIndex.current += 1;
      }
      setExpertTyping(false);
      setMessages((prev) => [...prev, { id: `e-${Date.now()}`, from: 'expert', text: reply }]);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }, 900);

    requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }} keyboardVerticalOffset={90}>
        <View style={[styles.header, isRTL && { flexDirection: 'row-reverse' }]}>
          <AnimatedPressable
            onPress={() => navigation.navigate('Home')}
            scaleTo={0.88}
            style={[styles.exitBtn, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}
            accessibilityLabel={t('chat.goHome')}
            accessibilityRole="button"
          >
            <Ionicons name="home" size={22} color={colors.primary} />
          </AnimatedPressable>
          <View style={[styles.avatarWrap, isRTL && { marginRight: 0, marginLeft: SPACING.sm }]}>
            <Image source={require('../images/round-logo.png')} style={styles.avatar} resizeMode="contain" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { textAlign: isRTL ? 'right' : 'left' }]}>{t('chat.title')}</Text>
            <Text style={[styles.headerSubtitle, { textAlign: isRTL ? 'right' : 'left' }]}>{t('chat.subtitle')}</Text>
          </View>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <ChatBubble item={item} colors={colors} styles={styles} isRTL={isRTL} />}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={
            expertTyping ? (
              <View style={styles.bubbleRow}>
                <View style={[styles.bubble, styles.bubbleExpert, styles.typingBubble]}>
                  <TypingDots color={colors.textSecondary} />
                </View>
              </View>
            ) : null
          }
        />

        <View style={styles.inputRow}>
          <View style={[styles.brandBar, isRTL && { flexDirection: 'row-reverse' }]}>
            <Image source={require('../images/round-logo.png')} style={[styles.brandBarLogo, isRTL && { marginRight: 0, marginLeft: 6 }]} resizeMode="contain" />
            <Text style={styles.brandBarText} numberOfLines={1}>{t('chat.brandBar')}</Text>
          </View>
          <View style={[styles.inputRowInner, isRTL && { flexDirection: 'row-reverse' }]}>
            <TextInput
              style={[styles.input, { textAlign: isRTL ? 'right' : 'left', writingDirection: isRTL ? 'rtl' : 'ltr', marginRight: isRTL ? 0 : SPACING.sm, marginLeft: isRTL ? SPACING.sm : 0 }]}
              placeholder={t('chat.placeholder')}
              placeholderTextColor={colors.textSecondary}
              value={input}
              onChangeText={setInput}
              multiline
              keyboardAppearance={isDark ? 'dark' : 'light'}
            />
            <AnimatedPressable style={styles.sendBtn} onPress={send} scaleTo={0.92}>
              <Text style={styles.sendBtnText}>{t('chat.send')}</Text>
            </AnimatedPressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(colors) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row', alignItems: 'center', padding: SPACING.md,
      borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface,
    },
    exitBtn: {
      width: 34, height: 34, borderRadius: 17, backgroundColor: colors.surfaceAlt,
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
    },
    avatarWrap: {
      width: 44, height: 44, borderRadius: 22,
      // Hardcoded white so the logo reads the same in light and dark theme.
      backgroundColor: '#FFFFFF',
      alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
      borderWidth: 1.5, borderColor: colors.primary,
      overflow: 'hidden',
    },
    avatar: { width: 32, height: 32 },
    headerTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
    headerSubtitle: { fontSize: 11, color: colors.primary, marginTop: 2 },
    subtitleWrapper: { flex: 1 },
    list: { padding: SPACING.md, paddingBottom: SPACING.lg },
    bubbleRow: { flexDirection: 'row', marginBottom: SPACING.sm },
    bubbleRowUser: { justifyContent: 'flex-end' },
    bubble: { maxWidth: '80%', padding: SPACING.md, borderRadius: RADIUS.lg },
    bubbleExpert: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderTopLeftRadius: 4 },
    bubbleUser: { backgroundColor: colors.primary, borderTopRightRadius: 4 },
    bubbleText: { fontSize: 14, color: colors.text, lineHeight: 21 },
    bubbleTextUser: { color: colors.textOnPrimary },
    typingBubble: { paddingVertical: 14, paddingHorizontal: 16 },
    inputRow: {
      borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface,
    },
    brandBar: {
      flexDirection: 'row', alignItems: 'center',
      paddingHorizontal: SPACING.md, paddingVertical: 6,
      backgroundColor: colors.successBg,
    },
    brandBarLogo: { width: 18, height: 18, borderRadius: 9, marginRight: 6, backgroundColor: '#FFFFFF' },
    brandBarText: { fontSize: 11, color: colors.primary, fontWeight: '600' },
    inputRowInner: {
      flexDirection: 'row', alignItems: 'flex-end', padding: SPACING.sm,
    },
    input: {
      flex: 1, backgroundColor: colors.background, borderRadius: RADIUS.md,
      borderWidth: 1, borderColor: colors.border, paddingHorizontal: SPACING.md,
      paddingVertical: 10, maxHeight: 100, fontSize: 14, color: colors.text, marginRight: SPACING.sm,
    },
    sendBtn: { backgroundColor: colors.cta, borderRadius: RADIUS.md, paddingHorizontal: SPACING.md, paddingVertical: 12 },
    sendBtnText: { color: colors.textOnCta, fontWeight: '700', fontSize: 14 },
  });
}

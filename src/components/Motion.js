// Small shared animation primitives — plain React Native Animated API only
// (no reanimated / native rebuild required), so every screen gets consistent,
// tasteful motion for free instead of hand-rolling Animated.Value per screen.
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Easing } from 'react-native';

// Fades + rises content in on mount. Pass `delay` to stagger list items
// (e.g. delay={index * 60}) for a cascading entrance instead of a flat pop.
export function FadeInView({ children, delay = 0, distance = 16, duration = 420, style }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(anim, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] });

  return (
    <Animated.View style={[style, { opacity: anim, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}

// Gentle scale+fade "pop" — good for badges, result screens, anything that
// should feel like it just landed rather than slid in.
export function PopInView({ children, delay = 0, style, fromScale = 0.85 }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.spring(anim, {
      toValue: 1,
      delay,
      friction: 7,
      tension: 60,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [fromScale, 1] });

  return (
    <Animated.View style={[style, { opacity: anim, transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );
}

// Drop-in replacement for TouchableOpacity that scales down slightly on
// press instead of just flickering opacity — used anywhere a card/row is
// tappable so the whole app feels responsive to touch.
export function AnimatedPressable({
  children,
  onPress,
  disabled = false,
  style,
  scaleTo = 0.97,
  ...rest
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () =>
    Animated.spring(scale, { toValue: scaleTo, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 }).start();

  return (
    <Pressable onPress={onPress} disabled={disabled} onPressIn={pressIn} onPressOut={pressOut} {...rest}>
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

// Three-dot "typing…" indicator — each dot bobs on its own phase offset.
export function TypingDots({ color }) {
  const dots = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const loops = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 140),
          Animated.timing(dot, { toValue: 1, duration: 320, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 320, easing: Easing.in(Easing.quad), useNativeDriver: true }),
          Animated.delay((2 - i) * 140),
        ])
      )
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [dots]);

  return (
    <Animated.View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {dots.map((dot, i) => {
        const translateY = dot.interpolate({ inputRange: [0, 1], outputRange: [0, -4] });
        return (
          <Animated.View
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: color,
              marginHorizontal: 2,
              opacity: dot.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
              transform: [{ translateY }],
            }}
          />
        );
      })}
    </Animated.View>
  );
}

// Pulses once — used to draw the eye to a value that just changed
// (e.g. a newly-earned "Done" badge).
export function usePulse(trigger) {
  const anim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!trigger) return;
    Animated.sequence([
      Animated.timing(anim, { toValue: 1.18, duration: 160, useNativeDriver: true }),
      Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 4 }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);
  return anim;
}

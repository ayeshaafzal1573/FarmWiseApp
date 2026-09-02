import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const ICONS = {
  Home: ['home-outline', 'home'],
  Progress: ['bar-chart-outline', 'bar-chart'],
  Chat: ['chatbubble-ellipses-outline', 'chatbubble-ellipses'],
  Profile: ['person-circle-outline', 'person-circle'],
};

export default function TabIcon({ route, focused }) {
  const { colors } = useTheme();
  const pair = ICONS[route] || ICONS.Home;
  const name = focused ? pair[1] : pair[0];
  const color = focused ? colors.primary : colors.textSecondary;
  const anim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: focused ? 1 : 0,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  }, [focused, anim]);

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -2] });

  return (
    <Animated.View style={{ transform: [{ scale }, { translateY }] }}>
      <Ionicons name={name} size={24} color={color} />
    </Animated.View>
  );
}
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

// Maps the emoji "icons" stored in content data to proper Ionicons names so
// we render a real icon set instead of emoji glyphs everywhere.
const EMOJI_TO_ICON = {
  '🌳': 'leaf',
  '🔍': 'search',
  '🪲': 'bug',
  '🐛': 'bug',
  '🪳': 'bug',
  '🎯': 'locate',
  '🧰': 'construct',
  '🍃': 'leaf',
  '🥀': 'flower',
  '✅': 'checkmark-circle',
  '📖': 'book',
  '📝': 'document-text',
  '🧠': 'school',
  '💯': 'ribbon',
  '🏆': 'trophy',
  '🌱': 'leaf',
  '🔒': 'lock-closed',
  '🍑': 'nutrition',
  '🥭': 'nutrition',
  '🌾': 'leaf',
  '☁️': 'cloud',
  '📅': 'calendar',
  '📄': 'document-text',
  '🏅': 'medal',
  '🍂': 'leaf',
  '⭐': 'star',
  '✔': 'checkmark-done',
  '🍎': 'nutrition',
  '🧅': 'leaf',
  '🐄': 'paw',
  '🐐': 'paw',
};

// Maps the friendly keys used across screens to Ionicons names.
const KEY_TO_ICON = {
  home: 'home',
  calendar: 'calendar',
  book: 'book',
  quiz: 'document-text',
  trophy: 'trophy',
  person: 'person',
  mail: 'mail',
  chat: 'chatbubble-ellipses',
  chart: 'bar-chart',
  lock: 'lock-closed',
  check: 'checkmark-circle',
  search: 'search',
  bug: 'bug',
  leaf: 'leaf',
  flower: 'flower',
  construct: 'construct',
  referral: 'locate',
};

export function iconFor(emojiOrKey) {
  const key = String(emojiOrKey || '').trim();
  if (!key) return 'leaf';
  return EMOJI_TO_ICON[key] || KEY_TO_ICON[key] || key;
}

export default function AppIcon({ name = 'leaf', size = 22, color, style }) {
  return <Ionicons name={iconFor(name)} size={size} color={color} style={style} />;
}
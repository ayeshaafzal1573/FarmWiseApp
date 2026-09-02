import * as Speech from 'expo-speech';

// Tracks *which* speaker is currently talking (by id), not just a global
// "something is playing" boolean — otherwise every SpeakerButton on screen
// lights up together whenever any one of them plays, and pressing a
// different button while one is active just stops it instead of switching
// to that button's own text.
let _speakingId = null;
const _listeners = new Set();

const notify = () => _listeners.forEach((fn) => fn(_speakingId));

export function speak(text, language = 'en-US', id = null) {
  if (!text) return;
  Speech.stop();
  _speakingId = id;
  notify();
  Speech.speak(text, {
    language,
    pitch: 1.0,
    rate: 0.75,
    onDone: () => { _speakingId = null; notify(); },
    onStopped: () => { _speakingId = null; notify(); },
    onError: () => { _speakingId = null; notify(); },
  });
}

export function speakAll(lines, language = 'en-US', id = null) {
  const clean = (lines || []).filter(Boolean).map((l) => l.replace(/^[•\-–|]?\s*(\d[\.\)])?\s*/, '')).filter(Boolean);
  speak(clean.join('. '), language, id);
}

export function stop() {
  Speech.stop();
  _speakingId = null;
  notify();
}

export function getSpeakingId() {
  return _speakingId;
}

export function isSpeaking() {
  return _speakingId !== null;
}

export function onSpeakingChange(fn) {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}

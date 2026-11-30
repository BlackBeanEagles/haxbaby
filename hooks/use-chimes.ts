'use client';

import { useEffect, useRef, useState } from 'react';

async function playTone(context: AudioContext, celebrate = false) {
  if (context.state === 'closed') return;
  await context.resume();
  const notes = celebrate ? [523.25, 659.25, 783.99] : [523.25];
  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + index * 0.11;
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.035, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.26);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  });
}

export function useChimes() {
  const context = useRef<AudioContext | null>(null);
  const [sound, setSound] = useState(false);
  const [soundError, setSoundError] = useState('');
  useEffect(
    () => () => {
      if (context.current?.state !== 'closed') void context.current?.close().catch(() => {});
    },
    [],
  );

  function unavailable() {
    setSound(false);
    setSoundError('Sound isn’t available in this browser. Everything else still works.');
  }
  function toggleSound() {
    if (sound) {
      setSound(false);
      void context.current?.suspend().catch(() => {});
      return;
    }
    try {
      if (!context.current || context.current.state === 'closed')
        context.current = new AudioContext();
      setSound(true);
      setSoundError('');
      void playTone(context.current).catch(unavailable);
    } catch {
      unavailable();
    }
  }
  function chime(celebrate = false) {
    if (sound && context.current) void playTone(context.current, celebrate).catch(unavailable);
  }
  return { sound, soundError, toggleSound, chime };
}

'use client';

import { useEffect, useState } from 'react';
import { files } from '@/lib/office/content';
import { parseProgress, STORAGE_KEYS } from '@/lib/office/progress';

export function useVisitorProgress() {
  const [found, setFound] = useState<number[]>([]);
  const [note, setNote] = useState('');
  const [returning, setReturning] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Only saved in this browser.');
  const [storageWarning, setStorageWarning] = useState('');

  useEffect(() => {
    // Session and local storage can fail independently (private browsing, quotas).
    try {
      setReturning(sessionStorage.getItem(STORAGE_KEYS.visitor) === 'yes');
      sessionStorage.setItem(STORAGE_KEYS.visitor, 'yes');
    } catch {
      /* The welcome message is optional. */
    }
    try {
      setNote((localStorage.getItem(STORAGE_KEYS.note) ?? '').slice(0, 180));
      setFound(parseProgress(localStorage.getItem(STORAGE_KEYS.progress), files.length));
    } catch {
      setStorageWarning(
        'Your discoveries work here, but this browser can’t keep them after you leave.',
      );
    }
  }, []);

  function persistProgress(next: number[]) {
    setFound(next);
    try {
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(next));
      setStorageWarning('');
    } catch {
      setStorageWarning('Found for now. This browser couldn’t save your progress for next time.');
    }
  }

  function markFound(id: number) {
    const next = parseProgress(JSON.stringify([...found, id]), files.length);
    persistProgress(next);
    return next;
  }

  function saveNote() {
    try {
      localStorage.setItem(STORAGE_KEYS.note, note.slice(0, 180));
      setSaveStatus('Tucked away on this device.');
    } catch {
      setSaveStatus('This browser couldn’t save your note. You can still copy it.');
    }
  }

  // Restart only the collection; the visitor's personal note is kept.
  function restart() {
    persistProgress([]);
  }
  return {
    found,
    markFound,
    note,
    setNote,
    saveStatus,
    setSaveStatus,
    saveNote,
    returning,
    storageWarning,
    restart,
  };
}

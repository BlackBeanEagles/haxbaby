'use client';
import { useTranslation } from '@/lib/office/locale';
import { useEffect, useState } from 'react';
export function OfflineControls() {
  const { t } = useTranslation();
  const [online, setOnline] = useState(true);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    if ('caches' in window)
      void caches
        .keys()
        .then((keys) => setSaved(keys.some((key) => key.startsWith('lost-pages-office-'))));
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  async function change(clear = false) {
    setBusy(true);
    setStatus('');
    try {
      if (!('serviceWorker' in navigator)) throw Error();
      const registration = await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;
      const worker = registration.active || registration.waiting || registration.installing;
      if (!worker) throw Error();
      await new Promise<void>((resolve, reject) => {
        const channel = new MessageChannel();
        const timeout = setTimeout(() => reject(Error()), 90000);
        channel.port1.onmessage = (e) => {
          clearTimeout(timeout);
          channel.port1.close();
          e.data.ok ? resolve() : reject(Error());
        };
        worker.postMessage({ type: clear ? 'CLEAR_OFFLINE' : 'SAVE_OFFLINE' }, [channel.port2]);
      });
      setSaved(!clear);
      setStatus(
        clear
          ? 'The offline copy has been removed.'
          : 'The office and activities are ready for an offline detour.',
      );
    } catch {
      setStatus('The office could not be saved. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <aside className="offline-controls" aria-label={t('Offline office')}>
      <div>
        <strong>
          {t(online ? 'A little office, even off the grid.' : 'You’re offline. Pip is still here.')}
        </strong>
        <p>
          {t(
            'Save the office and activities on this device. Guestbook notes and the review queue stay online.',
          )}
        </p>
      </div>
      <div>
        <button
          className="text-button"
          disabled={busy || (!online && !saved)}
          onClick={() => void change(saved)}
        >
          {t(
            busy
              ? 'Preparing your little office…'
              : saved
                ? 'Remove offline copy'
                : 'Keep this office offline',
          )}
        </button>
        <p role="status">{t(status)}</p>
      </div>
    </aside>
  );
}

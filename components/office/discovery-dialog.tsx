'use client';
import { useTranslation } from '@/lib/office/locale';
import { NoteEditor, type NoteEditorProps } from './note-editor';
import { useEffect, useRef, type RefObject } from 'react';
import { files } from '@/lib/office/content';
import { VisitorReceipt } from './visitor-receipt';
import { Discovery } from './activities/discovery';
interface Props {
  dialog: RefObject<HTMLDialogElement | null>;
  selected: number | null;
  close: () => void;
  open: (index: number) => void;
  ready: boolean;
  setReady: (ready: boolean) => void;
  found: number[];
  stamp: () => void;
  notes: NoteEditorProps;
  onRestart: () => void;
}
export function DiscoveryDialog({
  dialog,
  selected,
  close,
  open,
  ready,
  setReady,
  found,
  stamp,
  notes,
  onRestart,
}: Props) {
  const { t } = useTranslation();
  const complete = found.length === files.length;
  const nextFile = files.findIndex((_, i) => !found.includes(i));
  const current = selected !== null && selected < files.length ? files[selected] : null;
  const stamped = selected !== null && found.includes(selected);
  const stampButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (ready && !stamped) stampButton.current?.focus();
  }, [ready, stamped]);
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-labelledby="file-title"
      className={selected === files.length ? 'receipt-dialog' : 'discovery-dialog'}
    >
      <div className="file-modal">
        <button className="close-modal" onClick={close} aria-label={t('Close the file')}>
          {t('\u00D7')}
        </button>
        {t(
          current && selected !== null ? (
            <>
              <p className="eyebrow">
                {t('DEPARTMENT OF LOST PAGES \u00B7 ')}
                {t(current.tag)}
              </p>
              <h2 id="file-title" tabIndex={-1}>
                {t(current.name)}
              </h2>
              <p>{t(current.description)}</p>
              <Discovery
                key={selected}
                index={selected}
                done={stamped}
                onReady={() => setReady(true)}
              />
              <div className={'claim-slip ' + (stamped ? 'is-stamped' : '')}>
                <span>{t('CONTENTS OF THIS FILE')}</span>
                <strong>{t(current.item)}</strong>
                <button
                  ref={stampButton}
                  className={'stamp-button ' + (stamped ? 'filed-button' : '')}
                  aria-disabled={stamped || !ready}
                  onClick={stamp}
                >
                  {t(
                    stamped
                      ? '✓ FOUND & LOVED'
                      : ready
                        ? 'Stamp this as found'
                        : 'A little discovery first',
                  )}
                </button>
              </div>
              <p className="small-note" role="status">
                {t(
                  stamped
                    ? 'Pip has made it official. A small win for the filing system.'
                    : ready
                      ? 'That’s a little wonder worth keeping. Give it a stamp.'
                      : 'A tiny good thing. No forms, no fees.',
                )}
              </p>
              {t(selected === 2 && <NoteEditor {...notes} />)}
              {t(
                stamped && (
                  <button
                    className="next-discovery"
                    onClick={() => open(complete ? files.length : nextFile)}
                  >
                    {t(complete ? 'Your visitor receipt is ready' : 'Discover the next drawer')}
                    <span aria-hidden="true">{t('\u2733')}</span>
                  </button>
                ),
              )}
            </>
          ) : (
            <VisitorReceipt found={found} open={open} onRestart={onRestart} />
          ),
        )}
        <a className="modal-home" href="/">
          {t('The front desk is always here')}
        </a>
      </div>
    </dialog>
  );
}

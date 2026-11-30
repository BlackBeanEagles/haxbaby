'use client';
import { useTranslation } from '@/lib/office/locale';
import { useState } from 'react';
import { Envelope } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function PipLetter({ onReady, done }: Props) {
  const { t } = useTranslation();
  const [opened, setOpened] = useState(false);
  return (
    <div className="discovery-game letter-game">
      <button
        className="envelope-button"
        disabled={opened || done}
        onClick={() => {
          setOpened(true);
          onReady();
        }}
        aria-label={t('Open Pip\u2019s envelope')}
      >
        <Envelope open={opened || done} />
        <span>{t(opened || done ? 'A letter from Pip' : 'Open Pip’s envelope')}</span>
      </button>
      {t(
        opened || done ? (
          <div className="letter-message">
            <span className="eyebrow">{t('TO: THE PERSON WHO GOT LOST')}</span>
            <h3>
              {t('You are here.')}
              <br />
              {t('That counts.')}
            </h3>
            <p>
              {t(
                'You don\u2019t need to know where you\u2019re going to deserve a little kindness along the way.',
              )}
            </p>
            <span className="letter-signature">{t('Yours, Pip \u2661')}</span>
          </div>
        ) : (
          <p className="game-feedback">{t('Someone left this for whoever needed to find it.')}</p>
        ),
      )}
    </div>
  );
}

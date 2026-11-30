'use client';
import { useTranslation } from '@/lib/office/locale';
import { useState } from 'react';
import { Plant } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function GrowSomeday({ onReady, done }: Props) {
  const { t } = useTranslation();
  const [growth, setGrowth] = useState(0);
  return (
    <div className="discovery-game garden-game">
      <Plant stage={done ? 3 : growth} />
      <div className="growth-steps" aria-label={t('Growth: ' + (done ? 3 : growth) + ' of 3')}>
        {t(
          [1, 2, 3].map((i) => <span key={i} className={done || growth >= i ? 'complete' : ''} />),
        )}
      </div>
      <h3>{t('Help a someday bloom.')}</h3>
      <p>{t('Good things sometimes need a very small beginning.')}</p>
      <button
        className="activity-button"
        disabled={done || growth === 3}
        onClick={() => {
          setGrowth((v) => v + 1);
          if (growth === 2) onReady();
        }}
      >
        {t(
          done || growth === 3
            ? 'Look at you. You grew a beginning.'
            : ['Add a little sunlight', 'Give it a sip of water', 'Say “you’ve got this”'][growth],
        )}
      </button>
      <p className="game-feedback" role="status">
        {t(
          [
            'A seed of an idea. That’s enough to start.',
            'A little light. A little possibility.',
            'Growing is thirsty work. One more kind thing?',
            'Your someday is officially a today.',
          ][done ? 3 : growth],
        )}
      </p>
    </div>
  );
}

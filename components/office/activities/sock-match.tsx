'use client';
import { useTranslation } from '@/lib/office/locale';
import { useState } from 'react';
import { Sock } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function SockMatch({ onReady, done }: Props) {
  const { t } = useTranslation();
  const [choice, setChoice] = useState('');
  return (
    <div className="discovery-game">
      <div className="sock-clue">
        <Sock />
        <div>
          <span className="eyebrow">{t('A SMALL REUNION')}</span>
          <h3>{t('A sock is missing its match.')}</h3>
          <p>{t('Find the other striped sock. Pip believes in happy endings.')}</p>
        </div>
      </div>
      <div className="sock-options">
        {t(
          ['spot', 'stripe', 'star'].map((p, i) => (
            <button
              key={p}
              className={choice === p || (done && p === 'stripe') ? 'chosen' : ''}
              onClick={() => {
                setChoice(p);
                if (p === 'stripe') onReady();
              }}
              aria-pressed={choice === p || (done && p === 'stripe')}
              disabled={done || choice === 'stripe'}
            >
              <Sock pattern={p} />
              <span>{t(['Spotted', 'Striped', 'Starry'][i])}</span>
            </button>
          )),
        )}
      </div>
      <p className="game-feedback" role="status">
        {t(
          done || choice === 'stripe'
            ? 'A perfect pair. The filing system is quietly delighted.'
            : choice
              ? 'A lovely sock, but this one needs a striped friend.'
              : 'Choose a match. There’s no rush.',
        )}
      </p>
    </div>
  );
}

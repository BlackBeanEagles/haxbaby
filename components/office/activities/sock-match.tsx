'use client';
import { useState } from 'react';
import { Sock } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function SockMatch({ onReady, done }: Props) {
  const [choice, setChoice] = useState('');
  return (
    <div className="discovery-game">
      <div className="sock-clue">
        <Sock />
        <div>
          <span className="eyebrow">A SMALL REUNION</span>
          <h3>A sock is missing its match.</h3>
          <p>Find the other striped sock. Pip believes in happy endings.</p>
        </div>
      </div>
      <div className="sock-options">
        {['spot', 'stripe', 'star'].map((p, i) => (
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
            <span>{['Spotted', 'Striped', 'Starry'][i]}</span>
          </button>
        ))}
      </div>
      <p className="game-feedback" role="status">
        {done || choice === 'stripe'
          ? 'A perfect pair. The filing system is quietly delighted.'
          : choice
            ? 'A lovely sock, but this one needs a striped friend.'
            : 'Choose a match. There’s no rush.'}
      </p>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { Plant } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function GrowSomeday({ onReady, done }: Props) {
  const [growth, setGrowth] = useState(0);
  return (
    <div className="discovery-game garden-game">
      <Plant stage={done ? 3 : growth} />
      <div className="growth-steps" aria-label={'Growth: ' + (done ? 3 : growth) + ' of 3'}>
        {[1, 2, 3].map((i) => (
          <span key={i} className={done || growth >= i ? 'complete' : ''} />
        ))}
      </div>
      <h3>Help a someday bloom.</h3>
      <p>Good things sometimes need a very small beginning.</p>
      <button
        className="activity-button"
        disabled={done || growth === 3}
        onClick={() => {
          setGrowth((v) => v + 1);
          if (growth === 2) onReady();
        }}
      >
        {done || growth === 3
          ? 'Look at you. You grew a beginning.'
          : ['Add a little sunlight', 'Give it a sip of water', 'Say “you’ve got this”'][growth]}
      </button>
      <p className="game-feedback" role="status">
        {
          [
            'A seed of an idea. That’s enough to start.',
            'A little light. A little possibility.',
            'Growing is thirsty work. One more kind thing?',
            'Your someday is officially a today.',
          ][done ? 3 : growth]
        }
      </p>
    </div>
  );
}

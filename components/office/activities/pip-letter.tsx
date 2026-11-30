'use client';
import { useState } from 'react';
import { Envelope } from '../illustrations';
interface Props {
  onReady: () => void;
  done: boolean;
}
export function PipLetter({ onReady, done }: Props) {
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
        aria-label="Open Pip’s envelope"
      >
        <Envelope open={opened || done} />
        <span>{opened || done ? 'A letter from Pip' : 'Open Pip’s envelope'}</span>
      </button>
      {opened || done ? (
        <div className="letter-message">
          <span className="eyebrow">TO: THE PERSON WHO GOT LOST</span>
          <h3>
            You are here.
            <br />
            That counts.
          </h3>
          <p>
            You don’t need to know where you’re going to deserve a little kindness along the way.
          </p>
          <span className="letter-signature">Yours, Pip ♡</span>
        </div>
      ) : (
        <p className="game-feedback">Someone left this for whoever needed to find it.</p>
      )}
    </div>
  );
}

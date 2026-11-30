import { LittleStar } from './office-artwork';
interface Props {
  sound: boolean;
  toggleSound: () => void;
  soundError: string;
  found: number[];
  open: (index: number) => void;
}
export function SiteHeader({ sound, toggleSound, soundError, found, open }: Props) {
  return (
    <>
      {' '}
      <header className="header">
        <a className="brand" href="/" aria-label="The Department of Lost Pages home">
          <span className="brand-seal">
            <LittleStar />
          </span>
          <span>
            THE DEPARTMENT
            <br />
            OF LOST PAGES<span className="brand-period">.</span>
          </span>
        </a>
        <div className="header-right">
          <button className="sound-toggle" onClick={toggleSound} aria-pressed={sound}>
            <span aria-hidden="true">{sound ? '♫' : '♪'}</span> Sound {sound ? 'on' : 'off'}
          </button>
          <button className="pass-button" onClick={() => open(3)}>
            <span aria-hidden="true">✳</span> Visitor pass <b>{found.length}/3</b>
          </button>
          <a className="home-link" href="/">
            Back to somewhere{' '}
            <span className="home-icon" aria-hidden="true">
              ⌂
            </span>
          </a>
        </div>
      </header>
      {soundError && (
        <p className="sound-error" role="status">
          {soundError}
        </p>
      )}
    </>
  );
}

import { files } from '@/lib/office/content';
interface Props {
  found: number[];
  open: (index: number) => void;
  onRestart: () => void;
}
export function VisitorReceipt({ found, open, onRestart }: Props) {
  const complete = found.length === files.length;
  const nextFile = files.findIndex((_, i) => !found.includes(i));
  return (
    <div className={'visitor-receipt ' + (complete ? 'receipt-complete' : '')}>
      <p className="eyebrow">THE DEPARTMENT OF LOST PAGES</p>
      <div className="receipt-spark" aria-hidden="true">
        ✳
      </div>
      <p className="receipt-number">Visitor receipt · No. 00404</p>
      <h2 id="file-title" tabIndex={-1}>
        {complete ? 'Officially found.' : 'Your little detour.'}
      </h2>
      <p>
        {complete
          ? 'You took a wrong turn. You made something good of it.'
          : 'Three little wonders are waiting to be found. Your place is saved in this browser.'}
      </p>
      <div className="receipt-stamps">
        {files.map((file, i) => (
          <button
            key={file.name}
            className={found.includes(i) ? 'earned' : ''}
            onClick={() => open(i)}
            aria-label={(found.includes(i) ? 'Revisit: ' : 'Discover: ') + file.name}
          >
            <span aria-hidden="true">{found.includes(i) ? '✓' : file.symbol}</span>
            <strong>{file.receiptLabel}</strong>
            <small>{found.includes(i) ? 'FILED WITH LOVE' : 'WAITING FOR YOU'}</small>
          </button>
        ))}
      </div>
      {complete ? (
        <>
          <div className="receipt-love">FOUND & LOVED</div>
          <p className="receipt-signature">Filed with love, Pip</p>
          <a
            className="primary-button receipt-download"
            href="/visitor-receipt.svg"
            download="officially-found-visitor-receipt.svg"
          >
            Keep your visitor receipt <span aria-hidden="true">♡</span>
          </a>
          <p className="download-note">An illustrated SVG keepsake. Yours to save.</p>
        </>
      ) : (
        <button className="primary-button" onClick={() => open(nextFile === -1 ? 0 : nextFile)}>
          Find a little wonder <span aria-hidden="true">✳</span>
        </button>
      )}
      {complete && (
        <button className="restart-detour" onClick={onRestart}>
          Start another detour
        </button>
      )}
      <div className="receipt-motto">YOU ARE HERE. THAT COUNTS.</div>
    </div>
  );
}

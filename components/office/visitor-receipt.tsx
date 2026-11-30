'use client';
import { useTranslation } from '@/lib/office/locale';
import { files } from '@/lib/office/content';
interface Props {
  found: number[];
  open: (index: number) => void;
  onRestart: () => void;
}
export function VisitorReceipt({ found, open, onRestart }: Props) {
  const { t } = useTranslation();
  const complete = found.length === files.length;
  const nextFile = files.findIndex((_, i) => !found.includes(i));
  return (
    <div className={'visitor-receipt ' + (complete ? 'receipt-complete' : '')}>
      <p className="eyebrow">{t('THE DEPARTMENT OF LOST PAGES')}</p>
      <div className="receipt-spark" aria-hidden="true">
        {t('\u2733')}
      </div>
      <p className="receipt-number">{t('Visitor receipt \u00B7 No. 00404')}</p>
      <h2 id="file-title" tabIndex={-1}>
        {t(complete ? 'Officially found.' : 'Your little detour.')}
      </h2>
      <p>
        {t(
          complete
            ? 'You took a wrong turn. You made something good of it.'
            : 'Three little wonders are waiting to be found. Your place is saved in this browser.',
        )}
      </p>
      <div className="receipt-stamps">
        {t(
          files.map((file, i) => (
            <button
              key={file.name}
              className={found.includes(i) ? 'earned' : ''}
              onClick={() => open(i)}
              aria-label={t((found.includes(i) ? 'Revisit: ' : 'Discover: ') + file.name)}
            >
              <span aria-hidden="true">{t(found.includes(i) ? '✓' : file.symbol)}</span>
              <strong>{t(file.receiptLabel)}</strong>
              <small>{t(found.includes(i) ? 'FILED WITH LOVE' : 'WAITING FOR YOU')}</small>
            </button>
          )),
        )}
      </div>
      {t(
        complete ? (
          <>
            <div className="receipt-love">{t('FOUND & LOVED')}</div>
            <p className="receipt-signature">{t('Filed with love, Pip')}</p>
            <a
              className="primary-button receipt-download"
              href="/visitor-receipt.svg"
              download="officially-found-visitor-receipt.svg"
            >
              {t('Keep your visitor receipt')}
              <span aria-hidden="true">{t('\u2661')}</span>
            </a>
            <p className="download-note">{t('An illustrated SVG keepsake. Yours to save.')}</p>
          </>
        ) : (
          <button className="primary-button" onClick={() => open(nextFile === -1 ? 0 : nextFile)}>
            {t('Find a little wonder')}
            <span aria-hidden="true">{t('\u2733')}</span>
          </button>
        ),
      )}
      {t(
        complete && (
          <button className="restart-detour" onClick={onRestart}>
            {t('Start another detour')}
          </button>
        ),
      )}
      <div className="receipt-motto">{t('YOU ARE HERE. THAT COUNTS.')}</div>
    </div>
  );
}

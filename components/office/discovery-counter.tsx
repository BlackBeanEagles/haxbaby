'use client';
import { useTranslation } from '@/lib/office/locale';
import { files } from '@/lib/office/content';
import { Sock, Plant, Envelope } from './illustrations';
interface Props {
  found: number[];
  open: (index: number) => void;
  complete: boolean;
  nextFile: number;
}
export function DiscoveryCounter({ found, open, complete, nextFile }: Props) {
  const { t } = useTranslation();
  return (
    <section className="wonder-desk" aria-labelledby="wonders-title">
      <div className="desk-heading">
        <div>
          <p className="eyebrow">{t('THE LOST & FOUND COUNTER')}</p>
          <h2 id="wonders-title">
            {t('A little curiosity.')}
            <br />
            <em>{t('A rather good detour.')}</em>
          </h2>
        </div>
        <p>
          {t('Three drawers. Three tiny good things.')}
          <br />
          {t('Find them all. Pip has a receipt with your name on it.')}
          <br />
          <span>{t('(Well, \u201Cfound human.\u201D Pip\u2019s bad with names.)')}</span>
        </p>
      </div>
      <div className="wonder-grid">
        {t(
          files.map((file, i) => (
            <button
              className={'wonder-card ' + (found.includes(i) ? 'wonder-found' : '')}
              key={file.name}
              onClick={() => open(i)}
            >
              <span className="card-status">
                {t(file.tag)}
                <b>{t(found.includes(i) ? '✓ FOUND' : 'UNCLAIMED')}</b>
              </span>
              <div className="card-art">
                {t(
                  i === 0 ? (
                    <Sock />
                  ) : i === 1 ? (
                    <Plant stage={found.includes(1) ? 3 : 1} />
                  ) : (
                    <Envelope open={found.includes(2)} />
                  ),
                )}
              </div>
              <h3>{t(file.name)}</h3>
              <p>{t(file.hint)}</p>
              <span className="card-action">
                {t(found.includes(i) ? 'Visit this little wonder' : 'Open the file')}
                {t(' ')}
                <span aria-hidden="true">{t('+')}</span>
              </span>
            </button>
          )),
        )}
      </div>
      <div className={'quest-bottom ' + (complete ? 'quest-complete' : '')}>
        <div className="quest-progress">
          <div className="progress-track">
            <span style={{ width: (found.length / 3) * 100 + '%' }} />
          </div>
          <span role="status">
            {t(
              complete
                ? 'All three found. The department is delighted.'
                : `${found.length} of 3 wonders filed. A small adventure, at your own pace.`,
            )}
          </span>
        </div>
        <button className="text-button" onClick={() => open(complete ? 3 : nextFile)}>
          {t(complete ? 'Collect your visitor receipt' : 'Find the next little thing')}
        </button>
      </div>
    </section>
  );
}

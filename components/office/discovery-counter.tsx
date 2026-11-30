import { files } from '@/lib/office/content';
import { Sock, Plant, Envelope } from './illustrations';
interface Props {
  found: number[];
  open: (index: number) => void;
  complete: boolean;
  nextFile: number;
}
export function DiscoveryCounter({ found, open, complete, nextFile }: Props) {
  return (
    <section className="wonder-desk" aria-labelledby="wonders-title">
      <div className="desk-heading">
        <div>
          <p className="eyebrow">THE LOST & FOUND COUNTER</p>
          <h2 id="wonders-title">
            A little curiosity.
            <br />
            <em>A rather good detour.</em>
          </h2>
        </div>
        <p>
          Three drawers. Three tiny good things.
          <br />
          Find them all. Pip has a receipt with your name on it.
          <br />
          <span>(Well, “found human.” Pip’s bad with names.)</span>
        </p>
      </div>
      <div className="wonder-grid">
        {files.map((file, i) => (
          <button
            className={'wonder-card ' + (found.includes(i) ? 'wonder-found' : '')}
            key={file.name}
            onClick={() => open(i)}
          >
            <span className="card-status">
              {file.tag}
              <b>{found.includes(i) ? '✓ FOUND' : 'UNCLAIMED'}</b>
            </span>
            <div className="card-art">
              {i === 0 ? (
                <Sock />
              ) : i === 1 ? (
                <Plant stage={found.includes(1) ? 3 : 1} />
              ) : (
                <Envelope open={found.includes(2)} />
              )}
            </div>
            <h3>{file.name}</h3>
            <p>{file.hint}</p>
            <span className="card-action">
              {found.includes(i) ? 'Visit this little wonder' : 'Open the file'}{' '}
              <span aria-hidden="true">+</span>
            </span>
          </button>
        ))}
      </div>
      <div className={'quest-bottom ' + (complete ? 'quest-complete' : '')}>
        <div className="quest-progress">
          <div className="progress-track">
            <span style={{ width: (found.length / 3) * 100 + '%' }} />
          </div>
          <span role="status">
            {complete
              ? 'All three found. The department is delighted.'
              : `${found.length} of 3 wonders filed. A small adventure, at your own pace.`}
          </span>
        </div>
        <button className="text-button" onClick={() => open(complete ? 3 : nextFile)}>
          {complete ? 'Collect your visitor receipt' : 'Find the next little thing'}
        </button>
      </div>
    </section>
  );
}

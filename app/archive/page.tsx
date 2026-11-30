export default function Archive() {
  return (
    <main className="plain-page">
      <a className="eyebrow" href="/">
        THE DEPARTMENT OF LOST PAGES
      </a>
      <p className="eyebrow">LOST PROPERTY · OPEN TO THE CURIOUS</p>
      <h1>
        The things
        <br />
        left <em>behind.</em>
      </h1>
      <p>Every drawer has a story. These are a few of ours.</p>
      <div className="archive-list">
        <article>
          <span>PERSONAL EFFECTS</span>
          <h2>A very important sock</h2>
          <p>
            Found under a hyperlink, Tuesday. Blue, probably. Its partner sends a postcard every
            winter.
          </p>
        </article>
        <article>
          <span>UNFINISHED BUSINESS</span>
          <h2>A perfectly good someday</h2>
          <p>
            Handed in by someone waiting for the right moment. Still warm. Please collect whenever
            you’re ready.
          </p>
        </article>
        <article>
          <span>DIGITAL WANDERERS</span>
          <h2>A page that wandered away</h2>
          <p>
            Last seen at an address that no longer exists. If you find it, tell it there is no
            paperwork for coming back.
          </p>
          <a href="/a-page-that-wandered-away">Visit its last known address</a>
        </article>
      </div>
      <a className="primary-button" href="/">
        Back to the front desk
      </a>
    </main>
  );
}

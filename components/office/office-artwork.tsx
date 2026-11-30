'use client';
import { useTranslation } from '@/lib/office/locale';
import { useRef } from 'react';
import { files } from '@/lib/office/content';
export function LittleStar({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 1 24 15 39 20 24 24 20 39 15 24 1 20 15 15Z" fill="currentColor" />
    </svg>
  );
}
export function OfficeDrawing({
  onOpen,
  onPip,
  found,
  speech,
}: {
  onOpen: (i: number) => void;
  onPip: () => void;
  found: number[];
  speech: string;
}) {
  const { t } = useTranslation();
  const art = useRef<HTMLDivElement>(null);
  return (
    <div
      className="office-art"
      ref={art}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        art.current?.style.setProperty(
          '--look-x',
          ((e.clientX - r.left) / r.width) * 5 - 2.5 + 'px',
        );
        art.current?.style.setProperty('--look-y', ((e.clientY - r.top) / r.height) * 4 - 2 + 'px');
      }}
    >
      <div className="orbit-note">
        {t('please mind the')}
        <br />
        <span>{t('occasional ghost.')}</span>
        <svg viewBox="0 0 80 50" aria-hidden="true">
          <path
            d="M5 5Q74-2 50 40m-6-11 6 13 12-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </div>
      <svg
        className="scene"
        viewBox="0 0 640 540"
        role="img"
        aria-label={t(
          'A friendly ghost archivist beside a blue filing cabinet filled with lost things',
        )}
      >
        <defs>
          <pattern
            id="stripes"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <path d="M0 0V7" stroke="#263f50" strokeWidth="1" opacity=".15" />
          </pattern>
        </defs>
        <ellipse cx="333" cy="486" rx="238" ry="20" fill="#ddd7bc" />
        <g fill="none" stroke="#203a49" strokeWidth="2.4" strokeLinejoin="round">
          <path d="m212 178 286-24 49 29v278l-47 19-286-23Z" fill="#9bb2b5" />
          <path d="m498 154 49 29v278l-47 19Z" fill="#718e94" />
          <path d="M214 180h287v300H214z" fill="#bacbca" />
          <path d="M214 180h287v300H214z" fill="url(#stripes)" />
          <path d="M226 195h263v79H226zM226 288h263v79H226zM226 381h263v79H226z" fill="#b8cbca" />
          <path d="m238 195-4-37 89-6 10 10 135-11 4 44" fill="#e5bb7a" />
          <path d="m250 195 4-58h83l9 13h108v45" fill="#f0d591" />
          <path d="m272 180-3-63 69-3 9 15 106-6 4 60" fill="#f7e5b0" />
          <path d="m301 183-4-78 67-3 12 15 54-3 5 69" fill="#f9eed1" />
          <path d="m310 126 56-2m-55 12 93-3m-93 14 76-3" stroke="#b99e74" />
          <rect x="316" y="220" width="84" height="30" rx="2" fill="#f7efd7" />
          <rect x="316" y="313" width="84" height="30" rx="2" fill="#f7efd7" />
          <rect x="316" y="406" width="84" height="30" rx="2" fill="#f7efd7" />
          <path d="M337 257h42m-42 93h42m-42 93h42" strokeWidth="5" />
          <path d="m233 480-3 11h20l6-11m215 0 3 11h20l-3-11" fill="#203a49" />
          <path d="m195 149-7-37 27-5 8 36" fill="#ed927c" />
          <path d="m192 125 24-5m-20 20 24-5" />
          <path d="m176 151-10-65 12-3 17 64" fill="#e9c56f" />
          <path d="m166 86 2-14 10 11" fill="#f8e9c6" />
          <path d="M158 143h51l-6 40h-38Z" fill="#e4b59d" />
          <path
            d="M423 159v-24m0 0q-35-18-30-38 32 1 30 38m0 0q-3-30 19-36 16 25-19 36"
            fill="#6f8f65"
          />
          <path d="M403 148h42l-7 33h-27Z" fill="#ce7e65" />
          <g className="pip-ghost">
            <path
              d="M116 468q-8-39-2-83 4-39 39-43 40-5 56 40l14 72q-14-8-25 5-14-8-26 5-13-9-27 6-17-7-29-2Z"
              fill="#fdf8e8"
            />
            <path d="m122 401-19 12m100-16 18 7" strokeWidth="3" strokeLinecap="round" />
            <path d="M147 417q8 9 16-1" strokeLinecap="round" />
            <g className="pip-eyes">
              <ellipse cx="137" cy="402" rx="3" ry="5" fill="#203a49" stroke="none" />
              <ellipse cx="168" cy="398" rx="3" ry="5" fill="#203a49" stroke="none" />
            </g>
            <ellipse cx="128" cy="416" rx="8" ry="4" fill="#e7a28c" stroke="none" />
            <ellipse cx="180" cy="412" rx="8" ry="4" fill="#e7a28c" stroke="none" />
          </g>
          <path d="m96 457-8 28 55 9 6-32Z" fill="#f3cf81" />
          <path d="m96 457 19 25 34-20" />
          <path d="M549 442h35l9 42h-52Z" fill="#e3b69a" />
          <path
            d="M565 445v-30m0 13q-30-4-25-21 23-3 25 21m0-4q25-3 25-22-23-2-25 22"
            fill="#83936a"
          />
        </g>
        <g fill="#203a49" fontFamily="monospace" fontSize="12" textAnchor="middle">
          <text x="358" y="239">
            {t('ODD SOCKS')}
          </text>
          <text x="358" y="332">
            {t('SOMEDAYS')}
          </text>
          <text x="358" y="425">
            {t('LOST PAGES')}
          </text>
        </g>
        <g fill="#ce7159">
          <path d="m111 214 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" />
          <path d="m566 284 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
        </g>
        <g fill="#203a49">
          <circle cx="165" cy="277" r="2" />
          <circle cx="568" cy="189" r="2" />
          <circle cx="590" cy="356" r="2" />
        </g>
      </svg>
      <div className="pip-speech" role="status" key={speech}>
        {t(speech)}
      </div>
      <div className="drawer-targets" aria-label={t('Investigate the filing cabinet')}>
        {t(
          files.map((f, i) => (
            <button
              className={'drawer-target drawer-' + i + (found.includes(i) ? ' drawer-found' : '')}
              key={f.name}
              onClick={() => onOpen(i)}
              aria-label={t('Open drawer: ' + f.name)}
              title={t('Open ' + f.name)}
            >
              <span>{t(found.includes(i) ? 'Filed as found' : 'Open ' + f.name)}</span>
              {t(found.includes(i) && <b aria-hidden="true">{t('\u2713')}</b>)}
            </button>
          )),
        )}
        <button className="pip-target" onClick={onPip} aria-label={t('Say hello to Pip')}>
          <span>{t('Say hello to Pip')}</span>
        </button>
      </div>
      <div className="art-caption">
        <button onClick={onPip}>{t('Meet Pip. Keeper of misplaced things.')}</button>
        <span>{t('Click a drawer. Find a little wonder.')}</span>
      </div>
    </div>
  );
}

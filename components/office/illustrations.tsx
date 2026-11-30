'use client';
import { useTranslation } from '@/lib/office/locale';
import { useId } from 'react';
export function Sock({ pattern = 'stripe' }: { pattern?: string }) {
  const { t } = useTranslation();
  const clip = useId();
  return (
    <svg viewBox="0 0 120 130" aria-hidden="true" className="sock-drawing">
      <defs>
        <clipPath id={clip}>
          <path d="M52 14h39v61c0 21-35 40-57 40-24 0-28-20-10-31l28-19Z" />
        </clipPath>
      </defs>
      <path
        d="M52 14h39v61c0 21-35 40-57 40-24 0-28-20-10-31l28-19Z"
        fill={pattern === 'stripe' ? '#efbd8e' : pattern === 'spot' ? '#a9c3bd' : '#d5b4bd'}
        stroke="#243c47"
        strokeWidth="3"
      />
      <g clipPath={'url(#' + clip + ')'} stroke="#243c47" fill="#243c47" opacity=".75">
        {t(
          pattern === 'stripe' ? (
            <>
              <path d="M40 36h65M40 52h65M33 76l26 37M17 89l13 28" strokeWidth="5" />
            </>
          ) : pattern === 'spot' ? (
            <>
              {t(
                [0, 1, 2, 3, 4, 5].map((i) => (
                  <circle
                    key={i}
                    cx={i < 3 ? 65 : 43 + i * 5}
                    cy={i < 3 ? 33 + i * 18 : 35 + i * 10}
                    r="4"
                  />
                )),
              )}
            </>
          ) : (
            <>
              <path d="m71 35 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" />
              <path d="m40 89 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" />
            </>
          ),
        )}
      </g>
      <path d="M52 24h39" stroke="#243c47" strokeWidth="3" />
    </svg>
  );
}
export function Plant({ stage = 3 }: { stage?: number }) {
  const { t } = useTranslation();
  return (
    <svg viewBox="0 0 160 150" aria-hidden="true" className={'plant-drawing growth-' + stage}>
      <ellipse cx="80" cy="137" rx="45" ry="6" fill="#ded7b8" />
      <path d="M53 98h54l-8 36H61Z" fill="#dc9d79" stroke="#243c47" strokeWidth="2.5" />
      <path d="M49 97h62v11H49Z" fill="#eac494" stroke="#243c47" strokeWidth="2.5" />
      {t(
        stage === 0 ? (
          <ellipse cx="80" cy="91" rx="7" ry="4" fill="#665143" />
        ) : (
          <g className="plant-stem" stroke="#304a43" strokeWidth="2.5" strokeLinejoin="round">
            <path d={stage === 1 ? 'M80 99V75' : 'M80 99V43'} fill="none" />
            <path d="M80 84Q55 84 58 65 78 63 80 84Z" fill="#9fb69a" />
            {t(stage >= 2 && <path d="M80 68Q107 65 104 46 81 48 80 68Z" fill="#789a79" />)}
            {t(
              stage >= 3 && (
                <g className="plant-flower" fill="#d7907e">
                  <circle cx="80" cy="32" r="12" />
                  <circle cx="67" cy="40" r="12" />
                  <circle cx="93" cy="40" r="12" />
                  <circle cx="73" cy="53" r="12" />
                  <circle cx="87" cy="53" r="12" />
                  <circle cx="80" cy="42" r="8" fill="#f0d58e" />
                </g>
              ),
            )}
          </g>
        ),
      )}
    </svg>
  );
}
export function Envelope({ open = false }: { open?: boolean }) {
  const { t } = useTranslation();
  return (
    <svg
      viewBox="0 0 180 135"
      aria-hidden="true"
      className={'envelope-drawing ' + (open ? 'envelope-open' : '')}
    >
      <path d="M22 44 90 3l68 41" fill="#e7bf8e" stroke="#243c47" strokeWidth="2.5" />
      <g className="envelope-letter">
        <rect
          x="39"
          y="17"
          width="102"
          height="95"
          rx="2"
          fill="#fff9e7"
          stroke="#243c47"
          strokeWidth="2"
        />
        <path d="M57 40h66m-66 13h54m-54 13h61" stroke="#b1b29a" strokeWidth="2" />
        <path d="M90 94q-22-15-12-23 8-5 12 3 5-8 12-3 10 8-12 23" fill="#b65b45" />
      </g>
      <path d="M22 44h136v77H22Z" fill="#efcf98" stroke="#243c47" strokeWidth="2.5" />
      <path
        d="m22 121 68-48 68 48M22 44l68 48 68-48"
        fill="none"
        stroke="#243c47"
        strokeWidth="2"
      />
      {t(!open && <path d="m22 44 68 48 68-48Z" fill="#f7dfb0" stroke="#243c47" strokeWidth="2" />)}
    </svg>
  );
}

export type PipHat = 'none' | 'beret' | 'party';
export type PostcardScene = 'office' | 'garden' | 'night';
const escapeXml = (text: string) =>
  text.replace(
    /[<>&"']/g,
    (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!,
  );
export function createPostcard(message: string, hat: PipHat, scene: PostcardScene) {
  const palettes = {
    office: ['#f5f0dc', '#d3dbc4'],
    garden: ['#edf1db', '#b2c6a3'],
    night: ['#243c47', '#415770'],
  };
  const [background, ground] = palettes[scene];
  const ink = scene === 'night' ? '#fff2d7' : '#243c47';
  const lines =
    (message.trim() || 'A little lost. A little found.')
      .slice(0, 120)
      .match(/.{1,30}(?:\s|$)|.{1,30}/gu) || [];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700"><rect width="1000" height="700" fill="${background}"/><rect x="25" y="25" width="950" height="650" rx="8" fill="none" stroke="${ink}" stroke-dasharray="4 8"/><text x="60" y="85" fill="${ink}" font-family="Georgia" font-size="25">A postcard from the Department of Lost Pages</text><path d="M520 140v430" stroke="${ink}" stroke-dasharray="3 8"/><ellipse cx="270" cy="540" rx="165" ry="22" fill="${ground}"/>${scene === 'night' ? '<g fill="#efcf98"><circle cx="110" cy="180" r="4"/><circle cx="385" cy="220" r="4"/><circle cx="450" cy="150" r="4"/><path d="M145 250q50-60 15-95 80 25 45 85Z"/></g>' : scene === 'garden' ? '<g fill="#71906c"><path d="M90 530q-50-70-10-90 30 40 10 90M440 530q50-70 10-90-30 40-10 90"/></g>' : ''}<path d="M170 528q-30-190 12-265 80-125 160-12 40 65 27 265-35-30-67 4-35-28-65 4-35-22-67 4Z" fill="#fff8e6" stroke="#243c47" stroke-width="4"/><g fill="#243c47"><ellipse cx="230" cy="365" rx="7" ry="11"/><ellipse cx="302" cy="365" rx="7" ry="11"/></g><path d="M245 405q25 25 45-3" fill="none" stroke="#243c47" stroke-width="4"/><g fill="#dfa78f"><ellipse cx="208" cy="398" rx="18" ry="9"/><ellipse cx="324" cy="398" rx="18" ry="9"/></g>${hat === 'beret' ? '<path d="M180 270q60-95 155-35 35 40-155 35Z" fill="#ad4c36" stroke="#243c47" stroke-width="4"/><path d="m270 210 8-22" stroke="#243c47" stroke-width="7"/>' : hat === 'party' ? '<path d="m220 260 45-140 65 140Z" fill="#edc78b" stroke="#243c47" stroke-width="4"/><path d="m237 215 72 10m-62-40 45 7" stroke="#ad4c36" stroke-width="8"/>' : ''}<g fill="${ink}" font-family="Georgia" font-size="29">${lines.map((line, i) => `<text x="565" y="${270 + i * 43}">${escapeXml(line.trim())}</text>`).join('')}</g><text x="565" y="535" fill="${ink}" font-family="Georgia" font-size="25" font-style="italic">Filed with love, Pip</text><text x="60" y="635" fill="${ink}" font-family="Arial" font-size="15" letter-spacing="3">YOU ARE HERE. THAT COUNTS.</text></svg>`;
}
export function downloadPostcard(svg: string) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'a-postcard-from-pip.svg';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

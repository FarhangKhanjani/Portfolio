/**
 * Assembles obfuscated email links in the browser.
 *
 * Markup: <a data-email data-u="<user reversed>" data-d="<domain reversed>">
 *           <span data-email-text>fallback text</span></a>
 * The plain address never appears in the HTML, which stops simple scrapers.
 */
const reverse = (s: string) => s.split('').reverse().join('');

document.querySelectorAll<HTMLAnchorElement>('a[data-email]').forEach((link) => {
  const address = `${reverse(link.dataset.u ?? '')}@${reverse(link.dataset.d ?? '')}`;
  link.href = `mailto:${address}`;
  const text = link.querySelector('[data-email-text]');
  if (text) text.textContent = address;
});

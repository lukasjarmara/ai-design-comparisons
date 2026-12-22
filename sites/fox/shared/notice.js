// Unofficial concepts: links leave the frame, and a page opened on its own says what it is.
addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="http"]');
  if (a) { a.target = '_blank'; a.rel = 'noopener'; }
}, true);
if (top === self) addEventListener('DOMContentLoaded', () => {
  const b = document.createElement('button');
  b.textContent = 'Unofficial concept, not the FOX.CZ shop  \u00d7';
  b.style.cssText = 'all:initial;position:fixed;left:12px;bottom:12px;z-index:2147483647;padding:10px 14px;border-radius:6px;background:#1b1c1b;color:#fff;font:500 14px/1.3 sans-serif;cursor:pointer;max-width:calc(100vw - 24px)';
  b.onclick = () => b.remove();
  document.body.append(b);
});

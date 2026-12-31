
// ---------- header dropdowns (2026-12-20): hover or focus opens them on desktop; a tap toggles ----------
(() => {
  const dds = [...document.querySelectorAll('.dd')];
  if (!dds.length) return;
  const close = (dd) => { dd.classList.remove('is-open'); dd.querySelector('.dd__btn').setAttribute('aria-expanded', 'false'); };
  dds.forEach((dd) => {
    const btn = dd.querySelector('.dd__btn');
    btn.addEventListener('click', () => {
      const open = !dd.classList.contains('is-open');
      dds.forEach(close);
      dd.classList.toggle('is-open', open);
      dd.classList.toggle('is-closed', !open);   // lets a second tap close it even while hovered
      btn.setAttribute('aria-expanded', String(open));
    });
    dd.addEventListener('mouseleave', () => { dd.classList.remove('is-closed'); close(dd); });
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) { dd.classList.remove('is-closed'); close(dd); } });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) dds.forEach(close); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = dds.find((d) => d.contains(document.activeElement));
    dds.forEach(close);
    if (open) { open.classList.add('is-closed'); open.querySelector('.dd__btn').focus(); }
  });
})();

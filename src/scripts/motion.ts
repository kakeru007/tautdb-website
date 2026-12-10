const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
      if (e.target.matches('[data-chart]')) countUp(e.target as HTMLElement);
    }
  },
  { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
);
document.querySelectorAll('.reveal, [data-chart], .card').forEach((el) => io.observe(el));

/* ---------- nav shadow ---------- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- pipeline rail ---------- */
const steps = document.querySelector<HTMLElement>('[data-steps]');
if (steps) {
  const items = [...steps.querySelectorAll<HTMLElement>('[data-step]')];
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = steps.getBoundingClientRect();
    const mid = window.innerHeight * 0.55;
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    steps.style.setProperty('--p', p.toFixed(3));
    for (const it of items) it.classList.toggle('active', it.getBoundingClientRect().top < mid);
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------- number count-up ---------- */
function countUp(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el, i) => {
    const target = Number(el.dataset.count);
    const fmt = new Intl.NumberFormat(el.dataset.locale || 'en-US');
    if (reduce) { el.textContent = fmt.format(target); return; }
    const dur = 1200;
    const start = performance.now() + i * 70;
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / dur));
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt.format(Math.round(target * eased));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- hero transfer simulation ---------- */
const xfer = document.querySelector<HTMLElement>('[data-xfer]');
if (xfer) runTransfer(xfer);

function runTransfer(root: HTMLElement) {
  const s = JSON.parse(root.dataset.strings || '{}');
  const fmt = new Intl.NumberFormat(s.lang === 'id' ? 'id-ID' : 'en-US');
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const log = $('[data-xfer-log]');
  const barAll = $('[data-bar-all]');
  const barAllVal = $('[data-bar-all-val]');
  const barTbl = $('[data-bar-tbl]');
  const barTblVal = $('[data-bar-tbl-val]');
  const tblName = $('[data-bar-tbl-name]');
  const rate = $('[data-stat-rate]');
  const tablesEl = $('[data-stat-tables]');
  const rowsEl = $('[data-stat-rows]');
  const crc = $('[data-xfer-crc]');
  const state = $('[data-xfer-state]');

  const tables = [
    { name: 'customers', rows: 18240 },
    { name: 'products', rows: 3612 },
    { name: 'orders', rows: 50000 },
    { name: 'order_items', rows: 126400 },
    { name: 'payments', rows: 49871 },
  ];
  const total = tables.reduce((a, t) => a + t.rows, 0);
  const hex = () => Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(root);
  const waitVisible = async () => { while (!visible || document.hidden) await sleep(250); };

  const line = (text: string, kind = '') => {
    const li = document.createElement('li');
    if (kind) li.className = kind;
    li.textContent = text;
    log.appendChild(li);
    while (log.children.length > 4) log.firstElementChild?.remove();
  };

  const setAll = (done: number) => {
    const pct = Math.round((done / total) * 100);
    barAll.style.transform = `scaleX(${done / total})`;
    barAllVal.textContent = `${pct}%`;
    rowsEl.textContent = fmt.format(done);
  };

  const finalState = () => {
    root.classList.add('done');
    setAll(total);
    barTbl.style.transform = 'scaleX(1)';
    tblName.textContent = tables[tables.length - 1].name;
    barTblVal.textContent = fmt.format(tables[tables.length - 1].rows);
    tablesEl.textContent = `${tables.length}/${tables.length}`;
    rate.textContent = fmt.format(104326);
    const c = hex();
    crc.textContent = `crc32 ${c} = ${c}`;
    line(`✓ order_items  ${fmt.format(126400)}`, 'ok');
    line(`✓ payments  ${fmt.format(49871)}`, 'ok');
    line(s.logCommit, 'commit');
    state.textContent = '● done';
  };

  if (reduce) { finalState(); return; }

  const loop = async () => {
    for (;;) {
      await waitVisible();
      root.classList.remove('done', 'running');
      log.replaceChildren();
      setAll(0);
      barTbl.style.transform = 'scaleX(0)';
      barTblVal.textContent = '0';
      tblName.textContent = '—';
      tablesEl.textContent = `0/${tables.length}`;
      rate.textContent = '0';
      crc.textContent = 'crc32 ········';
      state.textContent = '● live';

      line(s.logPreflight, 'muted');
      await sleep(650);
      line(s.logSnapshot, 'sql');
      await sleep(650);
      line(s.logBegin, 'sql');
      await sleep(500);
      root.classList.add('running');

      let done = 0;
      for (let i = 0; i < tables.length; i++) {
        await waitVisible();
        const t = tables[i];
        tblName.textContent = t.name;
        const dur = 500 + (t.rows / total) * 2600;
        const t0 = performance.now();
        await new Promise<void>((resolve) => {
          const step = (now: number) => {
            const k = Math.min(1, (now - t0) / dur);
            const n = Math.round(t.rows * k);
            barTbl.style.transform = `scaleX(${k})`;
            barTblVal.textContent = fmt.format(n);
            setAll(done + n);
            rate.textContent = fmt.format(96000 + Math.round(Math.random() * 18000));
            if (Math.random() < 0.25) crc.textContent = `crc32 ${hex()}`;
            if (k < 1) requestAnimationFrame(step); else resolve();
          };
          requestAnimationFrame(step);
        });
        done += t.rows;
        const c = hex();
        crc.textContent = `crc32 ${c} = ${c}`;
        tablesEl.textContent = `${i + 1}/${tables.length}`;
        line(`✓ ${t.name}  ${fmt.format(t.rows)}  crc32 ${c}`, 'ok');
        await sleep(260);
      }

      root.classList.remove('running');
      line(s.logCommit, 'commit');
      root.classList.add('done');
      state.textContent = '● done';
      await sleep(4200);
    }
  };
  loop();
}

{
/* Sdílené dynamické prvky pro všechny návrhy webu MAPO */
const FORM = 'https://forms.gle/HBF23pBDvSn6qEgk7';
const OPEN = new Date(2027, 0, 14, 0, 0);
const CLOSE = new Date(2027, 6, 1, 23, 59);
const CAMP = new Date(2027, 7, 2, 8, 0);
const END = new Date(2027, 7, 6, 16, 0);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const DOODLE = {
  fotbal: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="44"/><path d="M50 30l17 12-6 20H39l-6-20z" fill="currentColor" fill-opacity=".35"/><path d="M50 30V8M67 42l20-8M61 62l12 18M39 62L27 80M33 42l-20-8"/></svg>',
  volejbal: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="44"/><path d="M50 6c-6 20-4 34 6 46M94 50c-20-4-34 0-44 6M14 76c14-14 26-20 42-20M50 52c-14 8-22 22-22 38M56 52c18 4 28 14 32 26"/></svg>',
  tenis: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="44"/><path d="M14 24c22 8 30 30 22 70M86 76C64 68 56 46 64 6"/></svg>',
  basket: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="50" cy="50" r="44"/><path d="M6 50h88M50 6v88M20 18c14 16 14 48 0 64M80 18c-14 16-14 48 0 64"/></svg>',
  hvezda: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"><path d="M50 8l11 27 29 3-22 19 7 29-25-15-25 15 7-29-22-19 29-3z"/></svg>',
  pinec: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="40" cy="38" r="28"/><path d="M58 58l26 26-6 6-26-26"/><circle cx="82" cy="18" r="8"/></svg>',
  badminton: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><circle cx="22" cy="78" r="12" fill="currentColor" fill-opacity=".4"/><path d="M30 70L60 20M30 70l40-30M30 70l50-12M60 20l20 38"/></svg>',
  svihadlo: '<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M34 96C14 60 10 20 34 14s26 22 16 36 18-30 32-20-4 50-18 66"/><rect x="26" y="94" width="14" height="22" rx="4"/><rect x="58" y="94" width="14" height="22" rx="4"/><circle cx="34" cy="32" r="6" fill="currentColor"/><circle cx="68" cy="40" r="6"/></svg>'
};
$$('[data-d]').forEach(e => { e.innerHTML = DOODLE[e.dataset.d] || ''; e.setAttribute('aria-hidden', 'true'); });

/* Stav přihlášek podle data */
function stav() {
  const now = new Date();
  if (now < OPEN) return { k: 'brzy', t: 'Přihlášky spouštíme 14. 1. 2027', s: 'Přihláška se tu objeví sama v den spuštění. Novinky mezitím sdílíme na Instagramu.', b: 'Sledovat novinky na Instagramu', u: 'https://www.instagram.com/mapo_tabor/' };
  if (now <= CLOSE) return { k: 'otevreno', t: 'Přihlášky jsou otevřené', s: 'Přihlásit se můžete do 1. 7. 2027. Platební údaje přijdou e-mailem.', b: 'Vyplnit on-line přihlášku', u: '#formular' };
  if (now < END) return { k: 'zavreno', t: 'Přihlášky jsou uzavřené', s: 'Na tábor se těšíme od 2. 8. Program dostanete e-mailem.', b: 'Sledovat nás na Instagramu', u: 'https://www.instagram.com/mapo_tabor/' };
  return { k: 'po', t: 'Letošní tábor je za námi', s: 'Fotky najdete v galerii. Termín dalšího ročníku brzy oznámíme.', b: 'Fotogalerie', u: '#galerie' };
}
const st = stav();
$$('[data-stav]').forEach(e => {
  e.dataset.k = st.k;
  e.innerHTML = `<strong>${esc(st.t)}</strong><span>${esc(st.s)}</span><a class="cta" href="${esc(st.u)}"${st.u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(st.b)}</a>`;
});
$$('[data-prihlaska]').forEach(a => { if (st.k === 'otevreno') { a.href = '#formular'; a.removeAttribute('target'); } else { a.href = '#prihlaska'; a.removeAttribute('target'); } });

/* Odpočet */
function tik() {
  const now = new Date();
  const cil = now < OPEN ? OPEN : CAMP;
  const lbl = now < OPEN ? 'do spuštění přihlášek' : 'do začátku tábora';
  let ms = Math.max(0, cil - now);
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  const m = Math.floor(ms / 6e4);
  const s = Math.floor((ms - m * 6e4) / 1e3);
  $$('[data-odpocet]').forEach(e => {
    e.innerHTML = [[d, 'dní'], [h, 'hodin'], [m, 'minut'], [s, 'sekund']].map(([n, l]) => `<div><b>${String(n).padStart(2, '0')}</b><small>${l}</small></div>`).join('') + `<p>${lbl}</p>`;
  });
}
if ($('[data-odpocet]')) { tik(); setInterval(tik, 1000); }

/* Vložený Google formulář (jen když jsou přihlášky otevřené) */
const fb = $('#form-box');
if (fb && st.k === 'otevreno') fb.closest('section').hidden = false;
if (fb && st.k === 'otevreno') fb.innerHTML = '<iframe src="https://docs.google.com/forms/d/12cNbmtTPEBEr1Wxe8ln90fNF4uAyoBJtdddsubmTEP4/viewform?embedded=true" title="Přihláška na tábor" loading="lazy">Načítání…</iframe><p class="ukazka">Formulář se nenačetl? <a href="' + FORM + '" target="_blank" rel="noopener">Otevřít přihlášku v novém okně</a></p>';
else if (fb && st.k !== 'brzy') fb.innerHTML = '<p>Přihlášky jsou pro letošní rok uzavřené.</p>';

/* Časová osa dne */
const DEN = [
  ['8:00', 'Sraz a rozcvička', 'Ráno se všichni potkáme v tělocvičně 11. ZŠ. Kdo dorazí první, vybírá hru.', 'rano'],
  ['9:00', 'Hry a sport', 'Fotbal, házená, florbal, volejbal, basketbal a pohybové hry.', 'hry'],
  ['10:00', 'Svačina', 'Svačiny a pitný režim jsou v ceně.', 'postreh'],
  ['12:00', 'Oběd v restauraci', 'Teplé jídlo každý den.', 'obed'],
  ['13:00', 'Výlet nebo zážitek', 'Aquapark, jump arena, koloběžky, výlety do okolí.', 'vylety'],
  ['14:30', 'Svačina a poslední hry', 'Netradiční aktivity, soutěže a odměny.', 'kostky'],
  ['16:00', 'Vyzvednutí', 'Unavení, ale šťastní.', 'parta']
];
const den = $('#den');
if (den) {
  den.innerHTML = `<div class="den-casy" role="tablist">${DEN.map((r, i) => `<button role="tab" id="den-${i}" aria-selected="${i === 0}">${r[0]}</button>`).join('')}</div><div class="den-detail"></div>`;
  const ukaz = i => {
    den.querySelectorAll('[role=tab]').forEach((b, j) => b.setAttribute('aria-selected', i === j));
    const r = DEN[i];
    den.querySelector('.den-detail').innerHTML = `<img src="foto/${r[3]}.jpg" alt=""><div><b>${r[0]}</b><h3>${r[1]}</h3><p>${r[2]}</p></div>`;
  };
  den.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) ukaz(+b.id.slice(4)); });
  ukaz(0);
}

/* FAQ */
const FAQ = [
  ['Od kolika do kolika tábor je?', 'Pondělí až pátek od 8:00 do 16:00, děti můžete vyzvednout i dřív.'],
  ['Pro jak staré děti je tábor?', 'Pro děti od 6 do 12 let.'],
  ['Moje dítě má alergii nebo dietu. Jde to?', 'Ano. Stravu domlouváme s restaurací a vždy ji vyřešíme individuálně. Stačí to uvést v přihlášce, případně nám napsat.'],
  ['Kdo na děti dohlíží?', 'Pedagogický dozor a kvalifikovaný zdravotník zotavovacích akcí po celý turnus.'],
  ['Jak se přihlásit a zaplatit?', 'Vyplníte on-line přihlášku. Na e-mail vám přijdou platební údaje i QR kód pro platbu.'],
  ['Vystavíte potvrzení pro zaměstnavatele nebo pojišťovnu?', 'Ano. Potvrzení o účasti a úhradě tábora vám na požádání vystavíme po skončení tábora. Můžete ho využít u zaměstnavatele nebo zdravotní pojišťovny.'],
  ['Co když dítě onemocní?', 'S lékařským potvrzením vracíme 60 % ceny bez ohledu na termín. Podrobnosti jsou ve storno podmínkách.'],
  ['Co si dítě vezme s sebou?', 'Sportovní oblečení a obuv ven, přezůvky do tělocvičny, láhev na pití, kšiltovku, opalovací krém, pláštěnku a kopii kartičky pojišťovny.']
];
const faq = $('#faq');
if (faq) faq.innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* Aktuality: v ostrém webu se načítají z databáze, kterou spravuje Claude */
const akt = $('#aktuality');
if (akt) fetch('novinky.json', { cache: 'no-cache' }).then(r => r.json()).then(list => {
  akt.innerHTML = list.map(n => `<article><time>${esc(n.datum)}</time><h3>${esc(n.nadpis)}</h3><p>${esc(n.text)}</p></article>`).join('');
}).catch(() => { akt.closest('section').hidden = true; });

/* Galerie s lightboxem */
const FOTO = [['parta', 'Celá parta'], ['rano', 'Ráno se všichni potkáme'], ['hry', 'Pohybové hry'], ['sipky', 'Šipky'], ['postreh', 'Hry na postřeh'], ['obed', 'Oběd v restauraci'], ['vylety', 'Výlet do lesa'], ['stezka', 'Naučná stezka'], ['tabor-ohen', 'Opékání párků'], ['aquapark', 'Aquapark'], ['trampoliny', 'Trampolíny'], ['kostky', 'Stavění z kostek'], ['pyramida', 'Pyramida z kostek'], ['jumparena', 'Jump arena']];
const gal = $('#fotky');
if (gal) {
  gal.innerHTML = FOTO.map(([f, t], i) => `<figure><button data-i="${i}" aria-label="Zvětšit: ${t}"><img src="foto/${f}.jpg" alt="${t}" loading="lazy"></button><figcaption>${t}</figcaption></figure>`).join('');
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true;
  lb.innerHTML = '<button class="lb-x" aria-label="Zavřít">×</button><button class="lb-p" aria-label="Předchozí">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n" aria-label="Další">›</button>';
  document.body.append(lb);
  let cur = 0;
  const show = i => { cur = (i + FOTO.length) % FOTO.length; lb.querySelector('img').src = `foto/${FOTO[cur][0]}.jpg`; lb.querySelector('figcaption').textContent = FOTO[cur][1]; lb.hidden = false; };
  gal.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
  lb.addEventListener('click', e => { if (e.target.closest('.lb-n')) show(cur + 1); else if (e.target.closest('.lb-p')) show(cur - 1); else if (e.target === lb || e.target.closest('.lb-x')) lb.hidden = true; });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') lb.hidden = true; if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
}

/* Rozbalovací panely (styl současného webu s +) */
$$('[data-toggle]').forEach(b => b.addEventListener('click', () => {
  const p = document.getElementById(b.dataset.toggle);
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open); p.hidden = !open;
}));

/* Animace při rolování */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(e => io.observe(e));
}

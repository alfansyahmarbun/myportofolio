// ===== ISI LINK SOSIAL MEDIA KAMU DI SINI (cukup di satu tempat) =====
const SOSMED = [
  { nama: 'WhatsApp',  ikon: 'fa-brands fa-whatsapp',    url: 'https://wa.me/08978883927' },
  { nama: 'Instagram', ikon: 'fa-brands fa-instagram',   url: 'https://www.instagram.com/_alfansya?hvrq=NG1hYmMxYjBvdW56' },
  { nama: 'LinkedIn',  ikon: 'fa-brands fa-linkedin-in', url: 'https://linkedin.com/in/USERNAME' },
  { nama: 'GitHub',    ikon: 'fa-brands fa-github',      url: 'https://github.com/alfansyahmarbun' },
  { nama: 'Email',     ikon: 'fa-solid fa-envelope',     url: 'mailto:alfansyahmarbun634@gmail.com' }
];
document.querySelectorAll('.socials').forEach(box => {
  box.innerHTML = SOSMED.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.nama}" title="${s.nama}"><i class="${s.ikon}"></i></a>`
  ).join('');
});

// Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menu HP: buka / tutup
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Menu aktif mengikuti bagian yang sedang dilihat
const sections = document.querySelectorAll('main section[id]');
const menuLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      menuLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
      );
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// Tombol jeda / putar video latar
const video = document.getElementById('bgVideo');
const vBtn = document.getElementById('videoToggle');
function refreshVideoBtn() { vBtn.textContent = tr(video.paused ? 'video.play' : 'video.pause'); }
vBtn.addEventListener('click', () => {
  if (video.paused) video.play(); else video.pause();
  refreshVideoBtn();
});
refreshVideoBtn();

// Hormati pengguna yang mematikan animasi di perangkatnya
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.pause();
  refreshVideoBtn();
}

// ===== Animasi muncul saat halaman digeser ke bawah =====
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const targets = [];
  // sel: selector, from: 'left'|'right' (opsional), base: jeda awal (detik), step: jeda antar elemen, cols: jumlah kolom
  const tambah = (sel, { from = '', base = 0, step = 0, cols = 99 } = {}) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (from) el.classList.add('from-' + from);
      el.style.setProperty('--d', (base + (i % cols) * step).toFixed(2) + 's');
      targets.push(el);
    });
  };

  tambah('.section-title');
  tambah('.about-grid');
  tambah('.about-grid > .about-col:first-child', { from: 'left',  base: .15 });
  tambah('.about-grid > .about-col:last-child',  { from: 'right', base: .30 });
  tambah('.about .sub');
  tambah('.logo-row a', { base: .1, step: .12 });
  tambah('.project-card', { step: .12, cols: 2 });
  tambah('.timeline > li');
  tambah('.contact');
  tambah('.contact > *', { base: .15, step: .1 });
  tambah('.foot-grid > div', { step: .12 });
  tambah('.foot-bottom');

  // garis timeline tergambar pelan-pelan
  const garis = document.querySelector('.timeline');
  if (garis) { garis.classList.add('line-anim'); targets.push(garis); }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      // setelah selesai, lepas kelas animasi supaya efek hover bawaan tidak terganggu
      if (el.classList.contains('reveal')) {
        const d = parseFloat(el.style.getPropertyValue('--d')) || 0;
        setTimeout(() => el.classList.remove('reveal', 'in', 'from-left', 'from-right'), (d + 1.1) * 1000);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });

  targets.forEach(el => io.observe(el));
}

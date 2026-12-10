// ===== Dua bahasa: Indonesia (default) & English =====
// Teks Indonesia diambil otomatis dari isi HTML. Di sini cukup tulis teks English.
// Mau ubah terjemahan? Edit teks di bawah, kuncinya sama dengan atribut data-i18n di index.html.
const EN = {
  'nav.about': 'About', 'nav.exp': 'Experience', 'nav.cta': 'Contact me',
  'hero.status': 'Open to job opportunities',
  'hero.greeting': 'Hello, welcome to my portfolio',
  'hero.lead': 'Hi, I\u2019m Alfansyah. A Software Engineering vocational school graduate who went on to complete a Diploma in Information Technology.',
  'hero.cta': 'Contact me', 'hero.cv': 'Download CV',
  'about.h1': 'Junior Web Developer &amp; D3 Information Technology Graduate',
  'about.p1': 'I\u2019m a Junior Web Developer and a D3 Information Technology graduate of Politeknik NEST Sukoharjo, with a vocational school background in Software Engineering. I focus on building web applications with PHP and MySQL, with an interest in API integration and apps that are practical for everyday use. My internship at a pharmaceutical company in Taiwan shaped my work discipline, attention to detail, and ability to adapt to cross-cultural environments. I started from the basics, joined a coding bootcamp, and keep building projects to sharpen my skills.',
  'about.p1': 'I\u2019m a Junior Web Developer and a D3 Information Technology graduate of Politeknik NEST Sukoharjo, with a vocational school background in Software Engineering. I focus on building web applications with PHP and MySQL, with an interest in API integration and apps that are practical for everyday use. My internship at a pharmaceutical company in Taiwan shaped my work discipline, attention to detail, and ability to adapt to cross-cultural environments. I started from the basics, joined a coding bootcamp, and keep building projects to sharpen my skills.',
  'about.h2': 'Professional Experience',
  'about.p2': 'I interned at <strong>TEH SENG Pharmaceutical Mfg. Co., Ltd.</strong>, Tainan, Taiwan (February \u2013 August 2026), in the production division: <strong>mixing, packaging, and quality control</strong>. I also helped pack export products in the warehouse. There I became used to working by SOP, being thorough, and collaborating in an international environment. <a class="inline-link" href="#pengalaman">See the details</a>.',
  'about.h3': 'Specialization &amp; Core Tech Stack',
  'about.p3': 'As a Junior Web Developer, I focus on building web applications with PHP and MySQL, and integrating third-party services through APIs. My skills include:',
  'stack.fe': '<b>Basic Frontend:</b> HTML, CSS, JavaScript, responsive design.',
  'stack.be': '<b>Backend:</b> Native PHP, authentication systems (login/register &amp; session), REST API integration (Google Gemini API, Open API).',
  'stack.db': '<b>Database:</b> MySQL (table design, PK/FK relations, ERD, data caching), phpMyAdmin.',
  'stack.web': '<b>Web Apps:</b> Progressive Web App (PWA).',
  'stack.std': '<b>Work standards:</b> SOP and quality control from pharmaceutical production experience.',
  'stack.learn': '<b>Currently learning:</b> Laravel, Git &amp; GitHub, Tailwind CSS, and web application security.',
  'about.h4': 'Let\u2019s Connect',
  'about.p4': 'I\u2019m open to discussion, collaboration, and new job opportunities. Feel free to reach me through the networks below.',
  'about.edu': 'Education &amp; bootcamp history',
  'proj.title': 'Project portfolio',
  'proj.final': 'Final project', 'proj.test': 'Test project', 'proj.done': 'Completed',
  'proj.food': 'A web app that identifies the additive ingredients in a food product.',
  'proj.arunika': 'Company profile website for an interior design &amp; build company.',
  'proj.porto.h': 'This portfolio website',
  'proj.porto': 'A personal site with a video background and a transparent glass look, built step by step from scratch.',
  'visit': 'Visit website',
  'exp.title': 'Work &amp; internship experience',
  'exp.role': 'Intern, Production Division',
  'exp.time': 'Feb 2026 \u2013 Aug 2026',
  'exp.b1': 'Handled mixing, packaging, and QC processes following pharmaceutical factory standards.',
  'exp.b2': 'Rotated across several production units, quickly mastering new workflows.',
  'exp.b3': 'Helped pack products for export in the warehouse.',
  'contact.h': 'Contact me',
  'contact.p': 'Interested in working together or have a job opportunity? Send a message, I\u2019m ready to talk.',
  'foot.desc': 'Junior Web Developer &amp; IT Programmer.',
  'foot.nav': 'Navigation', 'foot.about': 'About me', 'foot.exp': 'Experience', 'foot.contact': 'Contact',
  'foot.connect': 'Connect', 'foot.rights': 'All rights reserved.', 'foot.top': 'Back to top',
  'video.pause': 'Pause video', 'video.play': 'Play video',
  'meta.title': 'Muhamad Agus Alfansyah | Portfolio',
  'meta.desc': 'Portfolio of Muhamad Agus Alfansyah: an Information Technology student with industry work experience in Taiwan.'
};
// Teks Indonesia yang tidak sama dengan isi HTML (HTML-nya sudah berbahasa Inggris / perlu diganti)
const ID = {
  'proj.test': 'Project uji coba',
  'proj.arunika': 'Website company profile untuk perusahaan desain &amp; konstruksi interior, dibuat dengan HTML, CSS, dan JavaScript.',
  'video.pause': 'Jeda video', 'video.play': 'Putar video'
};

let LANG = 'id';
try { LANG = localStorage.getItem('lang') || 'id'; } catch (e) {}
if (LANG !== 'en') LANG = 'id';

const i18nEls = [...document.querySelectorAll('[data-i18n]')];
i18nEls.forEach(el => { el._id = ID[el.dataset.i18n] ?? el.innerHTML; });
const metaDesc = document.querySelector('meta[name="description"]');
const idTitle = document.title, idDesc = metaDesc ? metaDesc.content : '';

function tr(k) { return (LANG === 'en' ? EN[k] : ID[k]) || k; }

function setLang(l) {
  LANG = l;
  i18nEls.forEach(el => { el.innerHTML = l === 'en' ? (EN[el.dataset.i18n] ?? el._id) : el._id; });
  document.documentElement.lang = l;
  document.title = l === 'en' ? EN['meta.title'] : idTitle;
  if (metaDesc) metaDesc.content = l === 'en' ? EN['meta.desc'] : idDesc;
  document.querySelectorAll('#langToggle span').forEach(s => s.classList.toggle('on', s.dataset.l === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
  if (typeof refreshVideoBtn === 'function') refreshVideoBtn();
}
document.getElementById('langToggle').addEventListener('click', () => setLang(LANG === 'en' ? 'id' : 'en'));
setLang(LANG);

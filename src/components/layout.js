import { html, raw } from "../lib/render.js";
import { getGenres } from "../lib/data.js";

const NAV = [
  { label: "خانه", href: "/" },
  { label: "انیمه سریالی", href: "/series" },
  { label: "انیمه سینمایی", href: "/movies" },
  { label: "کالکشن‌ها", href: "/collections" },
  { label: "ژانرها", href: "/genre/" + encodeURIComponent("اکشن") },
  { label: "آرشیو", href: "/archive" },
];

function header(pathname) {
  const links = NAV.map(
    (n) => html`<a href="${n.href}" class="rounded-xl px-4 py-2 text-sm font-bold text-slate-300 transition hover:bg-violet-500/12 hover:text-white">${n.label}</a>`
  );
  return html`
  <header id="hdr" class="fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-300">
    <div class="mx-auto flex max-w-[1560px] items-center gap-7 px-6 py-4">
      <a href="/" class="flex flex-none items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 shadow-[0_6px_22px_rgba(124,92,255,.5)]">
          <span class="block h-4 w-4 rotate-[20deg] rounded-full border-[2.5px] border-white border-t-transparent"></span>
        </span>
        <span class="flex flex-col leading-none">
          <span class="text-xl font-black text-white tracking-tight">آنیموِرس</span>
          <span class="mt-0.5 text-[9px] font-semibold tracking-[3px] text-slate-500">ANIMEVERSE</span>
        </span>
      </a>
      <nav class="hidden flex-1 items-center gap-1 md:flex">${links}</nav>
      <form action="/search" method="get" class="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 focus-within:border-violet-400/60 md:flex">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8983a8" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
        <input name="q" placeholder="جستجوی انیمه…" class="w-36 bg-transparent text-sm font-semibold text-slate-100 outline-none placeholder:text-slate-500">
      </form>
      <button onclick="document.getElementById('authModal').showModal()" class="flex-none rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,92,255,.42)] transition hover:-translate-y-0.5">ورود / ثبت‌نام</button>
      <button onclick="document.getElementById('mnav').classList.toggle('hidden')" class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 md:hidden">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
    <div id="mnav" class="hidden border-t border-white/10 bg-[#0b0b16]/95 px-4 py-3 backdrop-blur md:hidden">
      ${NAV.map((n) => html`<a href="${n.href}" class="block rounded-xl px-4 py-3 text-sm font-bold text-slate-300 hover:bg-violet-500/12 hover:text-white">${n.label}</a>`)}
    </div>
  </header>`;
}

function footer() {
  const cols = [
    { title: "دسته‌بندی‌ها", links: [["انیمه سریالی", "/series"], ["انیمه سینمایی", "/movies"], ["کالکشن‌ها", "/collections"], ["آرشیو کامل", "/archive"]] },
    { title: "دسترسی سریع", links: [["درباره ما", "/about"], ["تماس با ما", "/contact"], ["سوالات متداول", "/faq"], ["قوانین و مقررات", "/terms"]] },
    { title: "اپلیکیشن", links: [["دانلود اندروید", "/"], ["نسخه iOS", "/"], ["اپلیکیشن ویندوز", "/"], ["تلویزیون هوشمند", "/"]] },
  ];
  return html`
  <footer class="relative z-10 mt-6 border-t border-white/10 bg-gradient-to-b from-transparent to-violet-500/5">
    <div class="mx-auto max-w-[1560px] px-6 py-14">
      <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="mb-4 flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700"><span class="block h-4 w-4 rotate-[20deg] rounded-full border-[2.5px] border-white border-t-transparent"></span></span>
            <span class="text-xl font-black text-white">آنیموِرس</span>
          </div>
          <p class="mb-5 max-w-xs text-sm leading-8 text-slate-400">مرجع تخصصی انیمه، انیمه سریالی و انیمیشن سینمایی با کیفیت بالا، دوبله و زیرنویس فارسی.</p>
          <div class="flex gap-2.5">
            ${["✈", "◎", "▶", "✦"].map((i) => html`<a href="#" class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-500/18">${i}</a>`)}
          </div>
        </div>
        ${cols.map((c) => html`
          <div>
            <div class="mb-4 text-[15px] font-extrabold text-white">${c.title}</div>
            <div class="flex flex-col gap-3">${c.links.map((l) => html`<a href="${l[1]}" class="text-[13px] font-semibold text-slate-400 transition hover:text-violet-300">${l[0]}</a>`)}</div>
          </div>`)}
      </div>
      <div class="mt-11 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
        <span class="text-xs font-semibold text-slate-500">© ۱۴۰۴ آنیموِرس — تمامی حقوق محفوظ است.</span>
        <span class="text-xs font-semibold text-slate-500">ساخته‌شده با ♥ برای طرفداران انیمه</span>
      </div>
    </div>
  </footer>`;
}

function authModal() {
  return raw(`
  <dialog id="authModal" class="m-auto w-full max-w-md rounded-3xl border border-violet-400/25 bg-gradient-to-b from-[#18162a]/95 to-[#0c0c16]/95 p-0 text-slate-100 backdrop:bg-black/70 backdrop:backdrop-blur-md">
    <form method="dialog" class="relative p-8">
      <button class="absolute left-5 top-5 h-9 w-9 rounded-xl bg-white/6 text-white">✕</button>
      <h2 class="mb-1.5 mt-3 text-2xl font-black text-white">ورود به حساب</h2>
      <p class="mb-6 text-[13px] font-semibold text-slate-400">برای دانلود و ثبت نظر وارد شوید</p>
    </form>
    <form onsubmit="event.preventDefault();document.getElementById('authMsg').className='rounded-xl border border-rose-400/35 bg-rose-500/12 p-3 text-[13px] font-bold text-rose-300';document.getElementById('authMsg').textContent='✕ اطلاعات وارد شده اشتباه است. لطفاً دوباره تلاش کنید.';" class="flex flex-col gap-3.5 px-8 pb-8">
      <input placeholder="ایمیل" class="rounded-xl border border-white/12 bg-black/30 p-4 text-sm font-semibold text-white outline-none">
      <input type="password" placeholder="رمز عبور" class="rounded-xl border border-white/12 bg-black/30 p-4 text-sm font-semibold text-white outline-none">
      <div id="authMsg"></div>
      <button class="rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 p-4 text-[15px] font-extrabold text-white shadow-[0_10px_30px_rgba(124,92,255,.45)]">ورود</button>
    </form>
  </dialog>`);
}

/** شل کامل صفحه با Tailwind CDN + فونت Vazirmatn */
export function layout({ title, content, pathname }) {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: { extend: {
      fontFamily: { sans: ['Vazirmatn', 'system-ui', 'sans-serif'] },
      colors: { brand: { DEFAULT: '#7c5cff', deep: '#4a3bd6' } },
    } },
  };
</script>
<style>
  body{background:#07070e;color:#eae8f5;font-family:Vazirmatn,system-ui,sans-serif}
  ::-webkit-scrollbar{width:11px;height:0}
  ::-webkit-scrollbar-thumb{background:#26243a;border-radius:20px;border:3px solid #0b0b14}
  .rail::-webkit-scrollbar{height:0}
  @keyframes fadeUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
  @keyframes slowZoom{from{transform:scale(1.04)}to{transform:scale(1.16)}}
</style>
</head>
<body class="min-h-screen">
  <div class="pointer-events-none fixed inset-0 z-0">
    <div class="absolute -top-[18%] right-[-8%] h-[52vw] w-[52vw] rounded-full" style="background:radial-gradient(circle,rgba(124,92,255,.16),transparent 62%);filter:blur(40px)"></div>
    <div class="absolute bottom-[-14%] left-[-10%] h-[46vw] w-[46vw] rounded-full" style="background:radial-gradient(circle,rgba(64,120,255,.12),transparent 62%);filter:blur(40px)"></div>
  </div>
  ${header(pathname)}
  <main class="relative z-10">${content}</main>
  ${footer()}
  ${authModal().value}
  <script>
    // هدر شیشه‌ای هنگام اسکرول + parallax بک‌دراپ
    const hdr = document.getElementById('hdr');
    addEventListener('scroll', () => {
      const on = scrollY > 30;
      hdr.style.background = on ? 'rgba(8,8,16,.82)' : 'transparent';
      hdr.style.backdropFilter = on ? 'blur(16px)' : 'none';
      hdr.style.borderColor = on ? 'rgba(255,255,255,.07)' : 'transparent';
      const bg = document.querySelector('[data-hero-bg]');
      if (bg) bg.style.transform = 'translateY(' + scrollY * 0.28 + 'px) scale(1.1)';
    }, { passive: true });
  </script>
</body>
</html>`;
}

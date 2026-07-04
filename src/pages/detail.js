import { html, raw } from "../lib/render.js";
import { getRelated, faNum } from "../lib/data.js";
import { animeCard } from "../components/card.js";

export function detailPage(a) {
  const related = getRelated(a);
  const metaRows = [
    ["عنوان اصلی", a.title_en],
    ["سال انتشار", faNum(a.year)],
    ["نوع", a.type === "movie" ? "انیمه سینمایی" : "انیمه سریالی"],
    ["استودیو", a.studio],
    ["کشور", a.country],
    ["وضعیت پخش", a.status],
    a.type === "movie" ? ["مدت زمان", faNum(a.runtime) + " دقیقه"] : ["تعداد قسمت", faNum(a.episode_count) + " قسمت"],
    a.type === "movie" ? ["کیفیت", "تا 4K"] : ["فصل‌ها", faNum(a.season_count) + " فصل"],
    ["زیرنویس", a.subtitle ? "فارسی" : "—"],
    ["دوبله", a.dubbed ? "فارسی" : "زبان اصلی"],
    ["امتیاز", faNum(a.rating.toFixed(1)) + " از ۱۰"],
  ];

  const qColors = { "360p": "#555", "480p": "#5a5a7a", "720p": "#2f6ec0", "1080p": "#7c5cff", BluRay: "#c084fc", "4K": "#ffcf3d" };
  const qualities = a.download_qualities.map(
    (q) => html`<button onclick="document.getElementById('authModal').showModal()" class="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[.03] px-5 py-4 text-right transition hover:border-violet-400/35 hover:bg-violet-500/8">
      <div class="flex items-center gap-3.5">
        <span class="flex h-11 w-11 flex-none items-center justify-center rounded-xl text-xs font-extrabold text-white" style="background:${raw(qColors[q.tag] || "#555")}">${q.tag}</span>
        <div><div class="text-[15px] font-extrabold text-white">${q.tag}</div><div class="mt-0.5 text-xs font-semibold text-slate-500">حجم ${q.size}</div></div>
      </div>
      <span class="flex items-center gap-2 text-[13px] font-bold text-violet-300">🔒 نیازمند ورود</span>
    </button>`
  );

  const comments = (a.comments || []).map(
    (c) => html`<div class="rounded-2xl border border-white/[.07] bg-white/[.03] p-5">
      <div class="mb-3 flex items-center gap-3">
        <span class="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-violet-500/25 text-[15px] font-extrabold text-white">${c.user[0]}</span>
        <div class="flex-1"><div class="flex items-center gap-2"><span class="text-sm font-extrabold text-white">${c.user}</span><span class="text-[11px] font-semibold text-amber-400">★ ${faNum(c.rating)}</span></div><div class="mt-0.5 text-[11px] font-semibold text-slate-500">${c.date}</div></div>
      </div>
      <p class="mb-3 text-sm leading-7 text-slate-300">${c.text}</p>
      <div class="flex items-center gap-4 text-xs font-bold text-slate-500"><span>♥ ${faNum(c.likes)}</span><span>پاسخ</span></div>
    </div>`
  );

  return html`
  <section class="relative flex min-h-[78vh] items-end overflow-hidden">
    <div data-hero-bg class="absolute inset-[-6%] z-0" style="background-image:url('${a.backdrop}');background-size:cover;background-position:center;animation:slowZoom 16s ease-in-out infinite alternate"></div>
    <div class="absolute inset-0 z-[1] bg-gradient-to-t from-[#07070e] via-[#07070e]/55 to-transparent"></div>
    <div class="absolute inset-0 z-[1] bg-gradient-to-l from-[#07070e]/90 to-transparent"></div>
    <div class="relative z-[2] mx-auto flex w-full max-w-[1560px] flex-wrap items-end gap-10 px-6 pb-12 pt-32 md:px-10">
      <div class="aspect-[2/3] w-[230px] flex-none overflow-hidden rounded-[18px] border border-white/12 shadow-[0_24px_70px_rgba(0,0,0,.7)]"><img src="${a.poster}" class="h-full w-full object-cover" onerror="this.style.background='linear-gradient(152deg,#3a2f6e,#12111f)'"></div>
      <div class="min-w-[280px] flex-1">
        <div class="mb-3.5 flex flex-wrap gap-2">${a.genres.map((g) => html`<a href="/genre/${encodeURIComponent(g)}" class="rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1.5 text-xs font-bold text-violet-200">${g}</a>`)}</div>
        <h1 class="mb-1.5 text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">${a.title_fa}</h1>
        <div class="mb-5 text-[15px] font-semibold tracking-[4px] text-slate-400">${a.title_en}</div>
        <div class="mb-6 flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/12 px-3.5 py-2"><span class="text-amber-400">★</span><span class="text-base font-extrabold text-amber-200">${faNum(a.rating.toFixed(1))}</span><span class="text-[11px] font-semibold text-amber-500/70">/۱۰</span></div>
          <span class="text-sm font-bold text-slate-200">${faNum(a.year)}</span>
          <span class="text-sm font-bold text-slate-200">${a.type === "movie" ? "انیمه سینمایی" : "انیمه سریالی"}</span>
          <span class="text-sm font-bold text-slate-200">${a.status}</span>
          ${a.dubbed ? raw(`<span class="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-bold text-emerald-300">دوبله فارسی</span>`) : ""}
          ${a.subtitle ? raw(`<span class="rounded-full border border-sky-400/35 bg-sky-500/12 px-3 py-1.5 text-xs font-bold text-sky-300">زیرنویس فارسی</span>`) : ""}
        </div>
        <div class="flex flex-wrap gap-3.5">
          <a href="#download" class="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 px-7 py-3.5 text-[15px] font-extrabold text-white shadow-[0_10px_30px_rgba(124,92,255,.5)] transition hover:-translate-y-0.5">▼ دانلود انیمه</a>
          <a href="/anime/${a.slug}" class="flex items-center gap-2 rounded-2xl border border-white/18 bg-white/[.07] px-6 py-3.5 text-[15px] font-extrabold text-white backdrop-blur transition hover:bg-white/[.14]">◷ تریلر</a>
        </div>
      </div>
    </div>
  </section>

  <div class="mx-auto grid max-w-[1560px] grid-cols-1 gap-11 px-6 pb-24 pt-5 md:px-10 lg:grid-cols-[1fr_340px]">
    <div>
      <div class="mb-11"><h3 class="mb-4 flex items-center gap-2.5 text-[22px] font-black text-white"><span class="h-5 w-1 rounded bg-violet-500"></span>خلاصه داستان</h3><p class="text-base leading-8 text-slate-300">${a.overview}</p></div>

      ${(a.gallery && a.gallery.length) ? html`<div class="mb-11"><h3 class="mb-4 flex items-center gap-2.5 text-[22px] font-black text-white"><span class="h-5 w-1 rounded bg-violet-500"></span>گالری تصاویر</h3><div class="grid grid-cols-3 gap-3">${a.gallery.map((g) => html`<div class="aspect-video overflow-hidden rounded-xl border border-white/8"><img src="${g}" class="h-full w-full object-cover" onerror="this.parentElement.style.background='linear-gradient(120deg,#2f2a5a,#12111f)'"></div>`)}</div></div>` : ""}

      <div id="download" class="mb-11 scroll-mt-24">
        <h3 class="mb-1.5 flex items-center gap-2.5 text-[22px] font-black text-white"><span class="h-5 w-1 rounded bg-violet-500"></span>دانلود انیمه</h3>
        <p class="mb-4.5 mb-5 text-[13px] font-semibold text-slate-500">برای دریافت لینک‌های دانلود باید وارد حساب کاربری خود شوید.</p>
        <div class="flex flex-col gap-2.5">${qualities}</div>
      </div>

      <div>
        <h3 class="mb-4.5 mb-5 flex items-center gap-2.5 text-[22px] font-black text-white"><span class="h-5 w-1 rounded bg-violet-500"></span>نظرات کاربران <span class="text-sm font-bold text-slate-500">(${faNum((a.comments || []).length)})</span></h3>
        <div onclick="document.getElementById('authModal').showModal()" class="mb-6 cursor-pointer rounded-2xl border border-white/8 bg-white/[.03] px-4.5 px-5 py-3.5 text-sm font-semibold text-slate-500 transition hover:border-violet-400/35">برای ثبت نظر وارد شوید…</div>
        <div class="flex flex-col gap-4">${comments.length ? comments : raw('<div class="text-sm text-slate-500">هنوز نظری ثبت نشده است.</div>')}</div>
      </div>
    </div>

    <aside>
      <div class="sticky top-24 rounded-[18px] border border-white/8 bg-white/[.03] p-6">
        <h3 class="mb-4.5 mb-4 text-[17px] font-black text-white">مشخصات</h3>
        ${metaRows.map((m) => html`<div class="flex justify-between gap-3 border-b border-white/[.06] py-3"><span class="text-[13px] font-semibold text-slate-500">${m[0]}</span><span class="text-[13px] font-bold text-slate-100">${m[1]}</span></div>`)}
      </div>
    </aside>
  </div>

  ${related.length ? html`<div class="mx-auto max-w-[1560px] px-6 pb-24 md:px-10">
    <div class="mb-5 flex items-center gap-3"><span class="h-8 w-1.5 rounded bg-gradient-to-b from-violet-500 to-indigo-700"></span><h2 class="text-[26px] font-black text-white">آثار مشابه</h2></div>
    <div class="rail flex gap-[18px] overflow-x-auto pb-4 pt-2">${related.map((r) => html`<div class="w-[190px] flex-none">${raw(animeCard(r))}</div>`)}</div>
  </div>` : ""}`;
}

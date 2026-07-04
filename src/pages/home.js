import { html, raw } from "../lib/render.js";
import { getAll, getGenres, getStudios, faNum } from "../lib/data.js";
import { animeCard } from "../components/card.js";

function rail({ title, subtitle, bar, href, items, ranked = false }) {
  return html`
  <section class="mt-14" style="animation:fadeUp .7s both">
    <div class="mb-5 flex items-end justify-between">
      <div class="flex items-center gap-3">
        <span class="h-8 w-1.5 rounded" style="background:${raw(bar)}"></span>
        <div>
          <h2 class="text-[26px] font-black tracking-tight text-white">${title}</h2>
          <div class="mt-0.5 text-xs font-semibold text-slate-500">${subtitle}</div>
        </div>
      </div>
      <a href="${href}" class="flex items-center gap-1.5 rounded-full bg-violet-500/8 px-3.5 py-2 text-[13px] font-bold text-violet-300 transition hover:bg-violet-500/18">مشاهده همه <span>←</span></a>
    </div>
    <div class="rail flex gap-[18px] overflow-x-auto px-0.5 pb-4 pt-2" style="scroll-snap-type:x mandatory">
      ${items.map((a, i) => html`<div class="w-[190px] flex-none" style="scroll-snap-align:start">${raw(animeCard(a, { rank: ranked ? i + 1 : null }))}</div>`)}
    </div>
  </section>`;
}

export function homePage() {
  const all = getAll();
  const byRating = [...all].sort((a, b) => b.rating - a.rating);
  const byYear = [...all].sort((a, b) => b.year - a.year);
  const airing = all.filter((a) => a.status === "درحال‌پخش");
  const movies = all.filter((a) => a.type === "movie");
  const dubbed = all.filter((a) => a.dubbed);

  const heroList = byRating.slice(0, 5);
  const h = heroList[0];
  const heroMeta = h.type === "movie" ? `${faNum(h.runtime)} دقیقه` : `${faNum(h.episode_count)} قسمت`;

  const genreCards = getGenres().slice(0, 12).map((g) => {
    const count = all.filter((a) => a.genres.includes(g)).length;
    return html`<a href="/genre/${encodeURIComponent(g)}" class="relative overflow-hidden rounded-2xl border border-white/8 p-6 transition hover:-translate-y-1 hover:border-white/25" style="background:linear-gradient(135deg,#3a2f6e,#1a1730)">
      <div class="relative text-lg font-extrabold text-white">${g}</div>
      <div class="relative mt-1 text-xs font-semibold text-white/60">${faNum(count)} انیمه</div>
    </a>`;
  });

  const studios = getStudios().sort((a, b) => b.count - a.count).slice(0, 6).map(
    (s) => html`<div class="flex min-w-[180px] flex-1 items-center gap-3.5 rounded-2xl border border-white/8 bg-white/[.03] px-5 py-4 transition hover:bg-white/[.06]">
      <span class="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 text-lg font-black text-white">${s.name[0]}</span>
      <div><div class="text-[15px] font-extrabold text-white">${s.name}</div><div class="mt-0.5 text-xs font-semibold text-slate-500">${faNum(s.count)} اثر</div></div>
    </div>`
  );

  return html`
  <section class="relative flex min-h-[92vh] flex-col justify-end overflow-hidden">
    <div data-hero-bg class="absolute inset-[-6%] z-0" style="background-image:url('${h.backdrop}');background-size:cover;background-position:center;animation:slowZoom 14s ease-in-out infinite alternate"></div>
    <div class="absolute inset-0 z-[2] bg-gradient-to-t from-[#07070e] via-[#07070e]/60 to-transparent"></div>
    <div class="absolute inset-0 z-[2] bg-gradient-to-l from-[#07070e]/90 to-transparent"></div>
    <div class="relative z-[3] mx-auto w-full max-w-[1560px] px-6 pb-12 md:px-10">
      <div class="max-w-2xl">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/16 px-4 py-1.5" style="animation:fadeUp .6s both">
          <span class="h-1.5 w-1.5 rounded-full bg-violet-400" style="box-shadow:0 0 10px #7c5cff"></span>
          <span class="text-xs font-bold tracking-wide text-violet-200">برگزیدهٔ سردبیر</span>
        </div>
        <h1 class="mb-2 text-4xl font-black leading-none tracking-tight text-white md:text-6xl lg:text-7xl" style="animation:fadeUp .7s both">${h.title_fa}</h1>
        <div class="mb-5 text-[15px] font-semibold tracking-[5px] text-slate-400">${h.title_en}</div>
        <div class="mb-5 flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/12 px-3 py-1.5"><span class="text-amber-400">★</span><span class="text-[15px] font-extrabold text-amber-200">${faNum(h.rating.toFixed(1))}</span></div>
          <span class="text-sm font-bold text-slate-200">${faNum(h.year)}</span>
          <span class="text-sm font-bold text-slate-200">${h.type === "movie" ? "انیمه سینمایی" : "انیمه سریالی"}</span>
          <span class="text-sm font-bold text-slate-200">${heroMeta}</span>
        </div>
        <p class="mb-7 max-w-xl text-base leading-8 text-slate-300" style="animation:fadeUp .85s both">${h.overview}</p>
        <div class="flex flex-wrap gap-3.5" style="animation:fadeUp .9s both">
          <a href="/anime/${h.slug}" class="flex items-center gap-2.5 rounded-2xl bg-white px-7 py-3.5 text-[15px] font-extrabold text-[#0a0a14] transition hover:-translate-y-0.5">▶ مشاهده انیمه</a>
          <a href="/anime/${h.slug}" class="flex items-center gap-2.5 rounded-2xl border border-white/18 bg-white/[.07] px-7 py-3.5 text-[15px] font-extrabold text-white backdrop-blur transition hover:bg-white/[.14]">◷ تریلر</a>
        </div>
      </div>
      <div class="rail mt-11 flex gap-3 overflow-x-auto pb-1.5">
        ${heroList.map((f) => html`<a href="/anime/${f.slug}" class="relative h-[84px] w-[150px] flex-none overflow-hidden rounded-xl border border-white/12 transition hover:-translate-y-1 hover:border-violet-400/70">
          <img src="${f.backdrop}" class="absolute inset-0 h-full w-full object-cover" onerror="this.style.display='none'">
          <div class="absolute inset-0 bg-gradient-to-t from-[#06060c]/90 to-transparent"></div>
          <div class="absolute inset-x-2.5 bottom-2 truncate text-xs font-extrabold text-white">${f.title_fa}</div>
        </a>`)}
      </div>
    </div>
  </section>

  <div class="mx-auto max-w-[1560px] px-6 pb-24 md:px-10">
    ${rail({ title: "جدیدترین انیمه‌ها", subtitle: "تازه‌ترین‌ها در آرشیو", bar: "linear-gradient(#7c5cff,#4a3bd6)", href: "/archive", items: byYear.slice(0, 10) })}
    ${rail({ title: "ترند این هفته", subtitle: "داغ‌ترین انیمه‌های این روزها", bar: "linear-gradient(#ff5470,#ff8a5c)", href: "/archive", items: byRating.slice(0, 10), ranked: true })}
    ${airing.length ? rail({ title: "در حال پخش", subtitle: "قسمت‌های جدید هر هفته", bar: "linear-gradient(#4ade80,#22b06b)", href: "/series", items: airing }) : ""}
    ${rail({ title: "برترین امتیازها", subtitle: "محبوب‌ترین‌ها نزد منتقدان", bar: "linear-gradient(#ffcf3d,#ff9d3d)", href: "/archive", items: byRating.slice(0, 10), ranked: true })}
    ${movies.length ? rail({ title: "انیمه سینمایی", subtitle: "شاهکارهای بلند انیمیشن", bar: "linear-gradient(#40c9ff,#7c5cff)", href: "/movies", items: movies }) : ""}
    ${dubbed.length ? rail({ title: "دوبله فارسی", subtitle: "با کیفیت دوبله اختصاصی", bar: "linear-gradient(#c084fc,#7c5cff)", href: "/archive", items: dubbed }) : ""}

    <div class="mt-16" style="animation:fadeUp .7s both">
      <div class="mb-5 flex items-center gap-3"><span class="h-8 w-1.5 rounded bg-gradient-to-b from-violet-500 to-indigo-700"></span><h2 class="text-[26px] font-black text-white">مرور بر اساس ژانر</h2></div>
      <div class="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">${genreCards}</div>
    </div>

    <div class="mt-16" style="animation:fadeUp .7s both">
      <div class="mb-5 flex items-center gap-3"><span class="h-8 w-1.5 rounded bg-gradient-to-b from-sky-400 to-violet-500"></span><h2 class="text-[26px] font-black text-white">استودیوهای برتر</h2></div>
      <div class="flex flex-wrap gap-3.5">${studios}</div>
    </div>
  </div>`;
}

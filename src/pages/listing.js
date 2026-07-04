import { html, raw } from "../lib/render.js";
import { filterSort, getGenres, faNum } from "../lib/data.js";
import { animeCard } from "../components/card.js";

const PER_PAGE = 12;

export function listingPage({ ctx, q = "", genre = null, searchParams }) {
  // پیش‌فرض‌های هر زمینه
  let type = searchParams.get("type") || "all";
  let sort = searchParams.get("sort") || "trending";
  const dub = searchParams.get("dub") === "1";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const gParam = searchParams.get("genre") || genre;

  let title = "آرشیو کامل انیمه", crumb = "خانه / آرشیو";
  if (ctx === "search") { title = q ? `نتایج جستجو برای «${q}»` : "جستجوی انیمه"; crumb = "خانه / جستجو"; }
  else if (ctx === "series") { title = "انیمه سریالی"; crumb = "خانه / انیمه سریالی"; type = type === "all" ? "series" : type; }
  else if (ctx === "movies") { title = "انیمه سینمایی"; crumb = "خانه / انیمه سینمایی"; type = type === "all" ? "movie" : type; }
  else if (ctx === "collections") { title = "کالکشن‌های ویژه"; crumb = "خانه / کالکشن‌ها"; }
  else if (ctx === "genre") { title = `ژانر: ${gParam}`; crumb = `خانه / ژانرها / ${gParam}`; }

  const list = filterSort({ q, type, genre: gParam, dub, sort });
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const cur = Math.min(page, totalPages);
  const items = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  // ساخت کوئری‌استرینگ برای لینک فیلترها (context را حفظ می‌کند)
  const base = ctx === "search" ? "/search" : ctx === "genre" ? `/genre/${encodeURIComponent(gParam)}` : `/${ctx}`;
  const qs = (over = {}) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    const merged = { type, sort, dub: dub ? "1" : "", ...over };
    if (merged.type && merged.type !== "all") p.set("type", merged.type);
    if (merged.sort && merged.sort !== "trending") p.set("sort", merged.sort);
    if (merged.dub) p.set("dub", "1");
    if (merged.page && merged.page > 1) p.set("page", merged.page);
    const s = p.toString();
    return base + (s ? "?" + s : "");
  };

  const btn = (active) => `rounded-xl px-4 py-2.5 text-[13px] font-bold transition border ${active ? "border-violet-400/50 bg-violet-500/18 text-violet-200" : "border-white/10 bg-white/[.04] text-slate-300 hover:text-white"}`;
  const chip = (active) => `rounded-full px-3.5 py-2 text-xs font-bold transition border ${active ? "border-violet-400/50 bg-violet-500/18 text-violet-200" : "border-white/10 bg-white/[.04] text-slate-400 hover:text-white"}`;

  const typeFilters = [["all", "همه"], ["series", "سریالی"], ["movie", "سینمایی"]].map(
    (t) => html`<a href="${qs({ type: t[0], page: 1 })}" class="${raw(btn(type === t[0]))}">${t[1]}</a>`
  );
  const sortFilters = [["trending", "محبوب"], ["rating", "امتیاز"], ["year", "جدیدترین"], ["name", "الفبا"]].map(
    (s) => html`<a href="${qs({ sort: s[0], page: 1 })}" class="${raw(btn(sort === s[0]))}">${s[1]}</a>`
  );
  const genreChips = [["", "همه ژانرها"], ...getGenres().map((g) => [g, g])].map(
    (g) => html`<a href="${g[0] ? `/genre/${encodeURIComponent(g[0])}` : "/archive"}" class="${raw(chip((gParam || "") === g[0]))}">${g[1]}</a>`
  );

  const pager = totalPages > 1
    ? html`<div class="mt-11 flex items-center justify-center gap-2">
        <a href="${qs({ page: Math.max(1, cur - 1) })}" class="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[13px] font-bold text-slate-300">قبلی</a>
        ${Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (n) => html`<a href="${qs({ page: n })}" class="min-w-[42px] rounded-xl border px-0 py-2.5 text-center text-[13px] font-bold ${raw(n === cur ? "border-violet-400/50 bg-violet-500/20 text-violet-200" : "border-white/10 bg-white/[.04] text-slate-300")}">${faNum(n)}</a>`
        )}
        <a href="${qs({ page: Math.min(totalPages, cur + 1) })}" class="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[13px] font-bold text-slate-300">بعدی</a>
      </div>`
    : "";

  return html`
  <div class="mx-auto max-w-[1560px] px-6 pb-24 pt-32 md:px-10">
    <div class="mb-3.5 text-[13px] font-bold text-slate-500">${crumb}</div>
    <h1 class="mb-2 text-4xl font-black tracking-tight text-white">${title}</h1>
    <p class="mb-8 text-sm font-semibold text-slate-500">${faNum(total)} انیمه یافت شد</p>

    <div class="mb-8 flex flex-wrap items-center gap-5 rounded-[18px] border border-white/8 bg-white/[.03] px-6 py-5">
      <div class="flex items-center gap-2.5"><span class="text-[13px] font-bold text-slate-500">نوع:</span><div class="flex gap-1.5">${typeFilters}</div></div>
      <div class="hidden h-6 w-px bg-white/10 sm:block"></div>
      <div class="flex items-center gap-2.5"><span class="text-[13px] font-bold text-slate-500">مرتب‌سازی:</span><div class="flex flex-wrap gap-1.5">${sortFilters}</div></div>
      <div class="hidden h-6 w-px bg-white/10 sm:block"></div>
      <a href="${qs({ dub: dub ? "" : "1", page: 1 })}" class="${raw(chip(dub))}">دوبله فارسی</a>
    </div>

    <div class="mb-9 flex flex-wrap gap-2">${genreChips}</div>

    ${total === 0
      ? html`<div class="py-24 text-center"><div class="mb-4 text-5xl opacity-40">🔍</div><div class="mb-2 text-xl font-extrabold text-white">نتیجه‌ای یافت نشد</div><div class="text-sm font-semibold text-slate-500">فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.</div></div>`
      : html`<div class="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">${items.map((a) => raw(animeCard(a)))}</div>`}
    ${pager}
  </div>`;
}

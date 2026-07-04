import { html, raw } from "../lib/render.js";
import { faNum } from "../lib/data.js";

/** کارت انیمه — data-driven و قابل‌استفاده مجدد */
export function animeCard(a, { rank = null } = {}) {
  const type = a.type === "movie" ? "سینمایی" : "سریالی";
  const meta = a.type === "movie" ? `${faNum(a.runtime)} دقیقه` : `${faNum(a.episode_count)} قسمت`;
  const badge = a.status === "درحال‌پخش"
    ? `<span class="rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold px-2.5 py-1">در حال پخش</span>`
    : a.dubbed
      ? `<span class="rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200 text-[10px] font-bold px-2.5 py-1">دوبله فارسی</span>`
      : `<span class="rounded-full bg-black/50 border border-white/15 text-slate-200 text-[10px] font-bold px-2.5 py-1">زیرنویس</span>`;

  return html`
  <a href="/anime/${a.slug}" class="group relative block flex-none w-full overflow-hidden rounded-2xl aspect-[2/3] bg-[#12121f] shadow-[0_8px_26px_rgba(0,0,0,.5)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(124,92,255,.32)] hover:ring-1 hover:ring-violet-400/50">
    <img src="${a.poster}" alt="${a.title_fa}" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" onerror="this.style.display='none'">
    <div class="absolute inset-0 bg-gradient-to-t from-[#06060c]/95 via-[#06060c]/30 to-transparent"></div>
    ${rank ? raw(`<div class="pointer-events-none absolute -left-1.5 bottom-2 font-black text-[92px] leading-[.7] tracking-tighter text-white/10">${faNum(rank)}</div>`) : ""}
    <div class="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 backdrop-blur px-2.5 py-1.5 border border-white/10">
      <span class="text-amber-400 text-[11px]">★</span>
      <span class="text-white font-bold text-xs">${faNum(a.rating.toFixed(1))}</span>
    </div>
    <div class="absolute top-3 left-3">${raw(badge)}</div>
    <div class="absolute inset-0 flex flex-col justify-end gap-1 p-3.5">
      <div class="text-white font-extrabold text-[15px] leading-tight drop-shadow">${a.title_fa}</div>
      <div class="flex items-center gap-2 text-[11px] font-semibold text-violet-100/70">
        <span>${faNum(a.year)}</span><span class="h-[3px] w-[3px] rounded-full bg-violet-100/40"></span><span>${type}</span>
      </div>
    </div>
    <div class="absolute inset-0 flex flex-col justify-end gap-2 p-3.5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-t from-[#0a0816]/95 via-[#1c123a]/55 to-violet-500/10">
      <div class="text-white font-extrabold text-[15px] leading-tight">${a.title_fa}</div>
      <div class="text-[11px] font-semibold text-violet-200/85">${a.genres.slice(0, 3).join(" • ")}</div>
      <div class="text-[11px] font-semibold text-violet-100/60">${meta} • ${a.studio}</div>
    </div>
  </a>`;
}

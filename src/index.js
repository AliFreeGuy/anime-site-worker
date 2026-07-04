/**
 * ============================================================
 *  ANIMEVERSE — Cloudflare Worker
 *  Entry point + Router
 * ============================================================
 *
 *  خروجی استاندارد Cloudflare Worker (ES Module).
 *  همه‌ی صفحات به‌صورت سرور-ساید رندر می‌شوند و کاملاً data-driven هستند.
 *
 *  ساختار:
 *    src/index.js            → همین فایل (routing)
 *    src/lib/data.js         → لایه‌ی داده (JSON محلی + آداپتور TMDB)
 *    src/lib/render.js       → توابع کمکی رندر (html, escape)
 *    src/components/*.js      → کامپوننت‌های قابل‌استفاده مجدد
 *    src/pages/*.js           → صفحات
 */

import { getAll, getBySlug, filterSort, getGenres, getStudios } from "./lib/data.js";
import { layout } from "./components/layout.js";
import { homePage } from "./pages/home.js";
import { detailPage } from "./pages/detail.js";
import { listingPage } from "./pages/listing.js";
import { infoPage } from "./pages/info.js";
import { notFoundPage } from "./pages/notFound.js";

/** جدول مسیرها */
function route(pathname, searchParams, env) {
  const parts = pathname.split("/").filter(Boolean);

  // خانه
  if (parts.length === 0) {
    return { title: "آنیموِرس — مرجع تخصصی انیمه", body: homePage() };
  }

  // صفحه‌ی داخلی انیمه:  /anime/:slug
  if (parts[0] === "anime" && parts[1]) {
    const anime = getBySlug(parts[1]);
    if (!anime) return { status: 404, title: "یافت نشد", body: notFoundPage() };
    return { title: `${anime.title_fa} — آنیموِرس`, body: detailPage(anime) };
  }

  // جستجو:  /search?q=...
  if (parts[0] === "search") {
    const q = searchParams.get("q") || "";
    return {
      title: q ? `جستجو: ${q}` : "جستجوی انیمه",
      body: listingPage({ ctx: "search", q, searchParams }),
    };
  }

  // آرشیو / سریالی / سینمایی / کالکشن
  const listingCtx = { archive: "آرشیو کامل", series: "انیمه سریالی", movies: "انیمه سینمایی", collections: "کالکشن‌ها" };
  if (listingCtx[parts[0]]) {
    return {
      title: listingCtx[parts[0]],
      body: listingPage({ ctx: parts[0], searchParams }),
    };
  }

  // ژانر:  /genre/:name
  if (parts[0] === "genre" && parts[1]) {
    const g = decodeURIComponent(parts[1]);
    return { title: `ژانر ${g}`, body: listingPage({ ctx: "genre", genre: g, searchParams }) };
  }

  // صفحات اطلاعاتی
  if (["about", "contact", "terms", "faq"].includes(parts[0])) {
    return { title: "آنیموِرس", body: infoPage(parts[0]) };
  }

  return { status: 404, title: "یافت نشد", body: notFoundPage() };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // (اختیاری) API ساده برای مصرف کلاینت‌ساید / تست
    if (url.pathname === "/api/anime") {
      const list = filterSort({
        q: url.searchParams.get("q") || "",
        type: url.searchParams.get("type") || "all",
        genre: url.searchParams.get("genre") || null,
        sort: url.searchParams.get("sort") || "trending",
      });
      return Response.json({ count: list.length, results: list });
    }

    // رندر صفحه
    const r = route(url.pathname, url.searchParams, env);
    const html = layout({ title: r.title, content: r.body, pathname: url.pathname });

    return new Response(html, {
      status: r.status || 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};

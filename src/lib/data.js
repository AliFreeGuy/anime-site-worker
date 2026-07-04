/**
 * لایه‌ی داده — Data Layer
 * -----------------------------------------------------------
 * فعلاً از فایل محلی JSON می‌خواند. برای اتصال واقعی به TMDB
 * تابع `fetchFromTMDB` را پیاده‌سازی و در `getAll` جایگزین کنید.
 */
import anime from "../data/anime.json";

/* ---------------------------------------------------------------
 *  اتصال آینده به TMDB
 *  ---------------------------------------------------------------
 *  TMDB داده‌ی مخصوص انیمیشن را با فیلتر ژانر (16 = Animation) و
 *  کشور مبدأ (JP) برمی‌گرداند. این تابع را با env.TMDB_API_KEY کامل کنید
 *  و ساختار خروجی را با mapTMDB به مدل داخلی تبدیل کنید.
 *
 *  async function fetchFromTMDB(env, endpoint, params = {}) {
 *    const url = new URL(`https://api.themoviedb.org/3/${endpoint}`);
 *    url.searchParams.set("api_key", env.TMDB_API_KEY);
 *    url.searchParams.set("language", "fa-IR");
 *    url.searchParams.set("with_genres", "16");        // Animation
 *    url.searchParams.set("with_origin_country", "JP"); // فقط ژاپن/انیمه
 *    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
 *    const res = await fetch(url);
 *    return res.json();
 *  }
 *
 *  function mapTMDB(r) {
 *    return {
 *      id: r.id,
 *      slug: slugify(r.name || r.title),
 *      title_fa: r.name || r.title,
 *      title_en: r.original_name || r.original_title,
 *      overview: r.overview,
 *      poster: `https://image.tmdb.org/t/p/w500${r.poster_path}`,
 *      backdrop: `https://image.tmdb.org/t/p/original${r.backdrop_path}`,
 *      rating: Math.round(r.vote_average * 10) / 10,
 *      year: (r.first_air_date || r.release_date || "").slice(0, 4),
 *      type: r.media_type === "movie" ? "movie" : "series",
 *      // ... سایر فیلدها
 *    };
 *  }
 * --------------------------------------------------------------- */

export function getAll() {
  return anime;
}

export function getBySlug(slug) {
  return anime.find((a) => a.slug === slug) || null;
}

export function getGenres() {
  return [...new Set(anime.flatMap((a) => a.genres))];
}

export function getStudios() {
  const m = {};
  anime.forEach((a) => (m[a.studio] = (m[a.studio] || 0) + 1));
  return Object.entries(m).map(([name, count]) => ({ name, count }));
}

export function getRelated(a) {
  return anime
    .filter((x) => x.slug !== a.slug && x.genres.some((g) => a.genres.includes(g)))
    .slice(0, 8);
}

/** فیلتر + مرتب‌سازی مشترک برای جستجو/آرشیو/ژانر */
export function filterSort({ q = "", type = "all", genre = null, dub = false, sort = "trending" }) {
  let list = getAll();
  if (q) {
    const s = q.toLowerCase();
    list = list.filter((a) => (a.title_fa + " " + a.title_en).toLowerCase().includes(s));
  }
  if (type !== "all") list = list.filter((a) => a.type === type);
  if (genre) list = list.filter((a) => a.genres.includes(genre));
  if (dub) list = list.filter((a) => a.dubbed);

  const c = [...list];
  if (sort === "rating") c.sort((a, b) => b.rating - a.rating);
  else if (sort === "year") c.sort((a, b) => b.year - a.year);
  else if (sort === "name") c.sort((a, b) => a.title_fa.localeCompare(b.title_fa, "fa"));
  else c.sort((a, b) => b.rating - a.rating); // trending (ساده‌شده)
  return c;
}

/** تبدیل عدد به رقم فارسی */
export function faNum(n) {
  return String(n == null ? "" : n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

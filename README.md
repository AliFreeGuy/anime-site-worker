# 🎬 آنیموِرس — AnimeVerse

پلتفرم حرفه‌ای، سینمایی و مینیمالِ **انیمه** روی Cloudflare Workers.
رندر سرور-ساید، کاملاً data-driven، ریسپانسیو و آماده‌ی اتصال به TMDB.

> ⚠️ این پروژه فقط مخصوص Anime / Anime Series / Animated Movies / Animation Collections / Anime Specials است. هیچ محتوای لایواکشن، فیلم یا سریال معمولی در آن وجود ندارد.

---

## 🚀 اجرا

```bash
cd worker
npm install
npm run dev          # اجرای محلی روی http://localhost:8787
npm run deploy       # انتشار روی Cloudflare
```

نیازی به بک‌اند واقعی نیست؛ داده‌ها از `src/data/anime.json` خوانده می‌شوند.

---

## 📁 ساختار پروژه

```
worker/
├─ wrangler.toml            پیکربندی Cloudflare Worker
├─ package.json
└─ src/
   ├─ index.js              نقطه‌ی ورود + Router کامل
   ├─ data/
   │  └─ anime.json         داده‌ها (ساختار مشابه TMDB)
   ├─ lib/
   │  ├─ data.js            لایه‌ی داده: filter/sort + آداپتور TMDB
   │  └─ render.js          توابع کمکی رندر (html tag, escape)
   ├─ components/           کامپوننت‌های قابل‌استفاده مجدد
   │  ├─ layout.js          شل صفحه (head + header + footer + مودال Auth)
   │  └─ card.js            کارت انیمه
   └─ pages/
      ├─ home.js            صفحه‌ی اصلی (Hero + همه‌ی ردیف‌ها + ژانر + استودیو)
      ├─ detail.js          صفحه‌ی داخلی انیمه (اطلاعات + دانلود قفل‌شده + کامنت + مشابه)
      ├─ listing.js         جستجو / آرشیو / سریالی / سینمایی / ژانر (فیلتر + مرتب‌سازی + صفحه‌بندی)
      ├─ info.js            درباره / تماس / قوانین / سوالات متداول
      └─ notFound.js        صفحه‌ی ۴۰۴
```

---

## 🧭 مسیرها (Routing)

| مسیر | توضیح |
|------|-------|
| `/` | صفحه‌ی اصلی |
| `/anime/:slug` | صفحه‌ی داخلی انیمه |
| `/search?q=...` | جستجو |
| `/archive` | آرشیو کامل (با صفحه‌بندی و فیلتر) |
| `/series` `/movies` `/collections` | لیست‌های تفکیک‌شده |
| `/genre/:name` | انیمه‌های یک ژانر |
| `/about` `/contact` `/terms` `/faq` | صفحات اطلاعاتی |
| `/api/anime?q=&type=&genre=&sort=` | خروجی JSON (برای مصرف کلاینت‌ساید) |
| هر مسیر دیگر | ۴۰۴ |

پارامترهای فیلتر روی صفحات لیست از طریق query string کار می‌کنند و context را حفظ می‌کنند:
`type` (all/series/movie) · `sort` (trending/rating/year/name) · `dub` (1) · `page`.

---

## 🗃️ ساختار داده (TMDB-shaped)

هر انیمه در `anime.json`:

```jsonc
{
  "id": 1,
  "slug": "attack-on-titan",
  "title_fa": "حمله به تایتان",
  "title_en": "Attack on Titan",
  "overview": "…",
  "poster": "/images/posters/…jpg",
  "backdrop": "/images/backdrops/…jpg",
  "rating": 9.0,
  "year": 2013,
  "genres": ["اکشن", "درام"],
  "studio": "WIT Studio / MAPPA",
  "status": "پایان‌یافته",          // یا «درحال‌پخش»
  "type": "series",                 // series | movie
  "season_count": 4,
  "episode_count": 87,
  "runtime": 24,
  "country": "ژاپن",
  "subtitle": true,
  "dubbed": true,
  "release_date": "2013-04-07",
  "download_qualities": [ { "tag": "1080p", "size": "1.4 GB", "locked": true } ],
  "gallery": ["…"],
  "cast": [ { "name": "…", "role": "…", "avatar": "" } ],
  "comments": [ { "user": "…", "date": "…", "rating": 4.5, "likes": 42, "text": "…", "replies": [] } ],
  "related_titles": ["vinland-saga"]
}
```

---

## 🔌 اتصال به TMDB

TMDB داده‌ی انیمیشن را با فیلتر می‌دهد:
- ژانر `16` = Animation
- کشور مبدأ `JP` = فقط انیمه (نه انیمیشن غربی)

مراحل:

1. کلید API را به‌صورت Secret ذخیره کنید:
   ```bash
   npx wrangler secret put TMDB_API_KEY
   ```
2. در `src/lib/data.js` توابع `fetchFromTMDB` و `mapTMDB` (به‌صورت کامنت آماده‌اند) را فعال کنید.
3. `getAll()` را `async` کرده و به‌جای JSON محلی، از TMDB بخوانید. برای کش می‌توانید KV را در `wrangler.toml` فعال کنید.

نمونه‌ی endpointها: `discover/tv?with_genres=16&with_origin_country=JP` و `discover/movie?with_genres=16&with_origin_country=JP`.

تصاویر: `https://image.tmdb.org/t/p/w500{poster_path}` و `.../original{backdrop_path}`.

---

## 🎨 استایل

- **TailwindCSS** (فعلاً از CDN برای اجرای بی‌دردسر). برای تولید نهایی، Tailwind را build و فایل CSS را به‌صورت استاتیک سرو کنید.
- فونت **Vazirmatn**، تم تیره‌ی سینمایی، رنگ accent بنفش `#7c5cff`.
- کاملاً RTL و ریسپانسیو (موبایل تا Ultrawide).

---

## 🧱 توسعه‌ی آینده

- **آرشیو بزرگ:** فقط `anime.json` را گسترش دهید یا به TMDB وصل شوید؛ صفحه‌بندی و فیلترها خودکار مقیاس می‌گیرند.
- **احراز هویت واقعی:** مودال Auth آماده است؛ آن را به Cloudflare Access / D1 / KV وصل کنید.
- **کش و سرعت:** استفاده از Cache API و KV برای پاسخ‌های TMDB.
- **تصاویر:** مسیر `/images/...` را به R2 یا CDN وصل کنید.
- **کامپوننت‌های بیشتر:** الگوی `components/*.js` را دنبال کنید (تابعی که رشته‌ی HTML برمی‌گرداند).

---

ساخته‌شده با ♥ برای طرفداران انیمه.

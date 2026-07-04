import { html } from "../lib/render.js";

export function notFoundPage() {
  return html`
  <div class="mx-auto max-w-2xl px-6 py-40 text-center">
    <div class="mb-2.5 bg-gradient-to-br from-violet-500 to-sky-400 bg-clip-text text-[130px] font-black leading-none text-transparent">۴۰۴</div>
    <h1 class="mb-3.5 text-3xl font-black text-white">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
    <p class="mb-7 text-base font-semibold text-slate-400">شاید این انیمه هنوز به آرشیو ما اضافه نشده باشد.</p>
    <a href="/" class="inline-block rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 px-8 py-4 text-[15px] font-extrabold text-white shadow-[0_10px_30px_rgba(124,92,255,.5)]">بازگشت به خانه</a>
  </div>`;
}

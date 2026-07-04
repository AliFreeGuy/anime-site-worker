import { html, raw } from "../lib/render.js";

const CONTENT = {
  about: {
    icon: "🎬", title: "درباره آنیموِرس",
    lead: "ما یک تیم عاشق انیمه‌ایم که رؤیای ساخت بهترین مرجع فارسی‌زبان انیمه را در سر داریم.",
    blocks: [
      ["ما که هستیم؟", "آنیموِرس یک پلتفرم تخصصی برای دنیای انیمه، انیمه سریالی و انیمیشن سینمایی است. هدف ما گردآوری بهترین آثار انیمیشن ژاپن و جهان در یک محیط مدرن، سریع و لذت‌بخش است."],
      ["مأموریت ما", "ما باور داریم انیمه یک هنر است. تلاش می‌کنیم با ارائه‌ی کیفیت بالا، دوبله و زیرنویس فارسی دقیق، و تجربه‌ی کاربری بی‌نقص، دنیای انیمه را برای فارسی‌زبانان دسترس‌پذیرتر کنیم."],
      ["چرا آنیموِرس؟", "آرشیو منظم و دسته‌بندی‌شده، کیفیت‌های متنوع دانلود از ۳۶۰p تا 4K، رابط کاربری سینمایی و سرعت بالا؛ همه‌ی این‌ها آنیموِرس را به انتخاب اول طرفداران انیمه تبدیل کرده است."],
    ],
  },
  contact: {
    icon: "✉", title: "تماس با ما", isContact: true,
    lead: "هر پیشنهاد، انتقاد یا درخواستی دارید، خوشحال می‌شویم بشنویم.",
    blocks: [["راه‌های ارتباطی", "از طریق فرم زیر می‌توانید مستقیماً با تیم پشتیبانی آنیموِرس در ارتباط باشید. معمولاً ظرف کمتر از ۲۴ ساعت پاسخ شما را می‌دهیم."]],
  },
  terms: {
    icon: "⚖", title: "قوانین و مقررات",
    lead: "استفاده از آنیموِرس به‌منزله‌ی پذیرش قوانین زیر است.",
    blocks: [
      ["۱. استفاده از خدمات", "کاربران متعهد می‌شوند از محتوای پلتفرم صرفاً برای استفاده‌ی شخصی و غیرتجاری بهره ببرند. هرگونه بازنشر یا فروش محتوا بدون اجازه ممنوع است."],
      ["۲. حساب کاربری", "مسئولیت حفظ امنیت اطلاعات حساب کاربری بر عهده‌ی کاربر است. آنیموِرس در قبال دسترسی غیرمجاز ناشی از سهل‌انگاری کاربر مسئولیتی ندارد."],
      ["۳. محتوا و کپی‌رایت", "ما به حقوق مالکیت معنوی احترام می‌گذاریم. در صورت مشاهده‌ی هرگونه تخلف، از طریق صفحه‌ی تماس با ما اطلاع دهید تا سریعاً بررسی شود."],
      ["۴. تغییرات قوانین", "آنیموِرس این حق را دارد که قوانین را در هر زمان به‌روزرسانی کند. تغییرات از طریق همین صفحه اطلاع‌رسانی خواهند شد."],
    ],
  },
  faq: {
    icon: "❔", title: "سوالات متداول",
    lead: "پاسخ پرسش‌های رایج کاربران را اینجا بیابید.",
    blocks: [
      ["آیا استفاده از آنیموِرس رایگان است؟", "بله، مرور آرشیو و مشاهده‌ی اطلاعات انیمه‌ها کاملاً رایگان است. برای دانلود لینک‌ها تنها کافی است یک حساب کاربری بسازید."],
      ["کیفیت‌های دانلود چگونه است؟", "هر انیمه در کیفیت‌های متنوع از ۳۶۰p تا 4K و نسخه‌ی BluRay ارائه می‌شود تا متناسب با سرعت اینترنت و دستگاه خود انتخاب کنید."],
      ["آیا انیمه‌ها دوبله فارسی دارند؟", "بسیاری از آثار محبوب با دوبله‌ی اختصاصی فارسی و همچنین زیرنویس فارسی دقیق ارائه می‌شوند."],
      ["چند وقت یک‌بار آرشیو به‌روز می‌شود؟", "آرشیو ما به‌صورت هفتگی به‌روزرسانی می‌شود و قسمت‌های جدید انیمه‌های در حال پخش بلافاصله اضافه می‌گردند."],
    ],
  },
};

export function infoPage(key) {
  const c = CONTENT[key] || CONTENT.about;
  return html`
  <div class="mx-auto max-w-3xl px-6 pb-24 pt-32">
    <div class="mb-12 text-center">
      <div class="mb-3.5 text-4xl">${c.icon}</div>
      <h1 class="mb-3 text-4xl font-black tracking-tight text-white">${c.title}</h1>
      <p class="mx-auto max-w-xl text-base font-semibold text-slate-400">${c.lead}</p>
    </div>
    <div class="flex flex-col gap-4.5 gap-4">
      ${c.blocks.map((b) => html`<div class="rounded-[18px] border border-white/8 bg-white/[.03] px-7 py-6"><h3 class="mb-3 text-[19px] font-extrabold text-white">${b[0]}</h3><p class="text-[15px] leading-8 text-slate-300">${b[1]}</p></div>`)}
    </div>
    ${c.isContact ? raw(`
      <form onsubmit="event.preventDefault();this.querySelector('button').textContent='✓ پیام شما ارسال شد';" class="mt-6 rounded-[20px] border border-violet-400/25 p-7" style="background:linear-gradient(135deg,rgba(124,92,255,.12),rgba(64,120,255,.06))">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input placeholder="نام شما" class="rounded-xl border border-white/12 bg-black/25 p-4 text-sm font-semibold text-white outline-none">
          <input placeholder="ایمیل" class="rounded-xl border border-white/12 bg-black/25 p-4 text-sm font-semibold text-white outline-none">
        </div>
        <textarea placeholder="پیام شما…" rows="4" class="mt-4 w-full resize-y rounded-xl border border-white/12 bg-black/25 p-4 text-sm font-semibold text-white outline-none"></textarea>
        <button class="mt-4 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-8 py-4 text-sm font-extrabold text-white">ارسال پیام</button>
      </form>`) : ""}
  </div>`;
}

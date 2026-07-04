/** توابع کمکی رندر */

/** فرار دادن HTML برای جلوگیری از XSS */
export function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * تگ تمپلیت `html` — آرایه‌ها را join و مقادیر را (به‌جز آرایه/عدد)
 * escape می‌کند. برای درج HTML خام از raw() استفاده کنید.
 */
export function html(strings, ...values) {
  return strings.reduce((out, str, i) => {
    let v = values[i - 1];
    if (Array.isArray(v)) v = v.join("");
    else if (v && v.__raw) v = v.value;
    else if (typeof v === "number") v = String(v);
    else v = esc(v);
    return out + (i ? v : "") + str;
  });
}

export function raw(value) {
  return { __raw: true, value };
}

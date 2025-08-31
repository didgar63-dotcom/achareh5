import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-16">
      <div className="container-max py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-gray-900 font-semibold mb-3">دیدگر</div>
          <p className="text-gray-500">رزرو سرویس‌های منزل با اطمینان و سرعت.</p>
        </div>
        <div>
          <div className="text-gray-900 font-semibold mb-3">شرکت</div>
          <ul className="space-y-2">
            <li><Link href="/about">درباره ما</Link></li>
            <li><Link href="/careers">فرصت‌های شغلی</Link></li>
            <li><Link href="/blog">بلاگ</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-gray-900 font-semibold mb-3">پشتیبانی</div>
          <ul className="space-y-2">
            <li><Link href="/help">مرکز راهنما</Link></li>
            <li><Link href="/safety">ایمنی</Link></li>
            <li><Link href="/contact">تماس</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-gray-900 font-semibold mb-3">قانونی</div>
          <ul className="space-y-2">
            <li><Link href="/terms">شرایط استفاده</Link></li>
            <li><Link href="/privacy">حریم خصوصی</Link></li>
            <li><Link href="/cookies">سیاست کوکی</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} دیدگر.
      </div>
    </footer>
  );
}

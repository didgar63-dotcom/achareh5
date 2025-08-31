import services from "@/lib/services.json";
import Link from "next/link";

export const metadata = { title: "رزرو — دیدگر" };

export default function BookPage() {
  return (
    <div className="container-max py-12">
      <h1 className="text-3xl font-bold">رزرو سرویس</h1>
      <p className="text-gray-600 mt-2">یک دسته را انتخاب کنید تا شروع کنیم.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s => (
          <Link className="rounded-3xl border border-gray-100 p-5 hover:-translate-y-1 transition shadow-soft bg-white"
            key={s.slug} href={`/services/${s.slug}`}>
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">{s.name}</div>
              <div className="text-sm text-gray-500">{`شروع از $${s.basePrice}`}</div>
            </div>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{s.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

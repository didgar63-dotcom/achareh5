import Link from "next/link";

export function ServiceCard({ service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block rounded-3xl border border-transparent bg-white p-6 shadow-soft transform transition hover:-translate-y-2 hover:shadow-xl">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-white/80 flex items-center justify-center p-2 shadow-sm">
          <img src={`/animations/${service.slug}.svg`} alt={service.name} className="w-10 h-10" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">{service.name}</div>
            <div className="text-sm text-gray-500">{`شروع از $${service.basePrice}`}</div>
          </div>
          <p className="mt-3 text-sm text-gray-600 line-clamp-3">{service.summary}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs text-gray-500">{service.features?.slice(0,2).join(" • ")}</div>
        <div className="text-sm font-medium text-brand-700">رزرو کنید →</div>
      </div>
    </Link>
  );
}

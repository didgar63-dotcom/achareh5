import services from "@/lib/services.json";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export default function ServiceDetail({ params }) {
  const service = services.find(s => s.slug === params.slug);
  if (!service) return notFound();

  return (
    <div className="container-max py-12 grid md:grid-cols-3 gap-10">
      <div className="md:col-span-2">
        <div className="mb-6 img-rounded overflow-hidden">
          <img src={`/animations/${service.slug}.svg`} alt={service.name} className="w-full h-56 object-cover" />
        </div>
        <h1 className="text-3xl font-bold">{service.name}</h1>
        <p className="text-gray-600 mt-2">{service.summary}</p>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {service.features.map(f => (
            <div key={f} className="rounded-2xl border border-gray-100 p-4 bg-white">
              <div className="text-sm font-semibold">{f}</div>
            </div>
          ))}
        </div>
      </div>
      <aside className="md:col-span-1">
        <div className="rounded-3xl border border-gray-100 p-6 shadow-soft bg-white sticky top-24">
          <div className="text-xl font-semibold">{`شروع از $${service.basePrice}`}</div>
          <p className="text-sm text-gray-600 mt-1">بدون هزینه پنهان. لغو آسان.</p>
          <div className="mt-6">
            <BookingForm service={service} />
          </div>
        </div>
      </aside>
    </div>
  );
}

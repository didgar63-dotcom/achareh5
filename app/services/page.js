import services from "@/lib/services.json";
import { ServiceCard } from "@/components/service-card";

export const metadata = { title: "خدمات — دیدگر" };

export default function ServicesPage() {
  return (
    <div className="container-max py-12">
      <h1 className="text-3xl font-bold">همه خدمات</h1>
      <p className="text-gray-600 mt-2">قیمت شفاف. نیروهای بررسی‌شده. رزرو در چند دقیقه.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s => <ServiceCard key={s.slug} service={s} />)}
      </div>
    </div>
  );
}

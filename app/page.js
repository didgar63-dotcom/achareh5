import { Hero } from "@/components/hero";
import { ServiceCard } from "@/components/service-card";
import services from "@/lib/services.json";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <section className="container-max py-16">
        <h2 className="text-2xl md:text-3xl font-bold">خدمات محبوب</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </section>
      <section className="container-max py-16">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-700 text-white p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="text-2xl font-semibold">به دنبال سرویس اختصاصی هستید؟</div>
            <p className="text-white/90 mt-1">نیازتان را بگوید تا متخصص مربوطه را هماهنگ کنیم.</p>
          </div>
          <a href="/contact" className="btn bg-white text-brand-700 hover:bg-white/90">تماس با پشتیبانی</a>
        </div>
      </section>
    </div>
  );
}

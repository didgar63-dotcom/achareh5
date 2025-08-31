"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-10 -left-40 pointer-events-none opacity-30">
        {/* decorative background */}
      </div>
      <div className="container-max py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            خدمات خانگی لوکس، با یک لمس.
          </motion.h1>
          <motion.p
            className="mt-5 text-lg text-gray-600 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            تیمی از متخصصان تاییدشده، برنامه‌ریزی ساده، قیمت شفاف و تجربه‌ای درجه‌یک.
          </motion.p>
          <motion.div
            className="mt-8 flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="/book" className="btn-primary">رزرو سرویس</Link>
            <Link href="/services" className="btn-outline">بررسی خدمات</Link>
          </motion.div>
          <div className="mt-6 text-sm text-gray-500">پشتیبانی ۲۴/۷ • پرداخت امن • ضمانت کیفیت</div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="card-lux p-6 rounded-3xl border border-gray-100 flex items-center justify-center"
        >
          <img src="/anim-hero.svg" alt="hero animation" className="w-full h-56 object-contain" />
        </motion.div>
      </div>
    </section>
  );
}

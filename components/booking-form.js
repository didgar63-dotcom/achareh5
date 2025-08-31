"use client";

import { useState } from "react";

export function BookingForm({ service }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    notes: ""
  });
  const [status, setStatus] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, service: service?.slug })
    });
    if (res.ok) setStatus("success");
    else setStatus("error");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <input required placeholder="نام و نام خانوادگی" className="w-full rounded-xl border border-gray-200 p-3" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input required placeholder="شماره تلفن" className="w-full rounded-xl border border-gray-200 p-3" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
      </div>
      <input required placeholder="آدرس" className="w-full rounded-xl border border-gray-200 p-3" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
      <div className="grid md:grid-cols-2 gap-4">
        <input required type="date" className="w-full rounded-xl border border-gray-200 p-3" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} />
        <input placeholder="توضیحات (اختیاری)" className="w-full rounded-xl border border-gray-200 p-3" value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} />
      </div>
      <button disabled={status==="loading"} className="btn-primary w-full">
        {status==="loading" ? "در حال رزرو..." : "تأیید رزرو"}
      </button>
      {status==="success" && <p className="text-green-600 text-sm">رزرو شد! در اسرع وقت با شما تماس می‌گیریم.</p>}
      {status==="error" && <p className="text-red-600 text-sm">خطایی رخ داد. دوباره تلاش کنید.</p>}
    </form>
  );
}

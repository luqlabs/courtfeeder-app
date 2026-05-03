"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

const LOCATION_OPTIONS = [
  "Lapangan Tenis Indoor A",
  "Lapangan Tenis Indoor B",
  "Lapangan Tenis Outdoor C",
  "Lapangan Badminton 1",
  "Lapangan Padel Senayan",
];

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "13:00", "14:00",
  "15:00", "16:00", "18:00", "19:00", "20:00",
];

const DURATION_OPTIONS = [
  "1 Jam (Rp 100.000)",
  "2 Jam (Rp 180.000)",
  "Paket Langganan",
];

export default function BookingPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    birthdate: "",
    phone: "",
    bankAccount: "",
    location: "",
    date: "",
    time: "",
    duration: "",
  });
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Nama wajib diisi";
    if (!form.email.trim()) newErrors.email = "Email wajib diisi";
    if (!form.birthdate) newErrors.birthdate = "Tanggal lahir wajib diisi";
    if (!form.phone.trim()) newErrors.phone = "Nomor WA wajib diisi";
    if (!form.bankAccount.trim()) newErrors.bankAccount = "No rekening wajib diisi";
    
    if (!form.location) newErrors.location = "Pilih lokasi mesin";
    if (!form.date) newErrors.date = "Pilih tanggal";
    if (!form.time) newErrors.time = "Pilih jam mulai";
    if (!form.duration) newErrors.duration = "Pilih durasi sewa";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      // Scroll to top to see errors
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setProcessing(true);

    // Simulate Payment Gateway & GPS API Prep
    setTimeout(() => {
      const bookingId = "CF-" + Math.floor(1000 + Math.random() * 9000);
      const ticketData = { ...form, bookingId, status: "PAID" };
      localStorage.setItem("courtfeeder_ticket", JSON.stringify(ticketData));
      router.push("/ticket");
    }, 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <main className="min-h-screen bg-off-white text-slate-900 pt-32">
      <Navbar />

      <AnimatePresence>
        {processing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-300 flex items-center justify-center bg-white/90 backdrop-blur-sm p-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-tennis-green rounded-full animate-spin mx-auto mb-6"></div>
              <p className="text-slate-900 font-bold tracking-widest uppercase text-sm">Menyambungkan ke Payment Gateway...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="max-w-4xl mx-auto px-4 md:px-6 mb-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Formulir Pendaftaran & Booking</h1>
          <p className="text-slate-500">Lengkapi data Anda untuk pembuatan akun (*database*) dan pemilihan jadwal.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            
            {/* User Data (Updated to Client Specs) */}
            <div>
              <h3 className="text-lg font-bold mb-4 border-b pb-2">Data Diri (Untuk Akun & Database)</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap</label>
                  <input
                    type="text" name="name"
                    value={form.name} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    placeholder="Sesuai KTP"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Tanggal Lahir</label>
                  <input
                    type="date" name="birthdate"
                    value={form.birthdate} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                  />
                  {errors.birthdate && <p className="text-red-500 text-xs mt-1">{errors.birthdate}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email" name="email"
                    value={form.email} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    placeholder="email@anda.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nomor WhatsApp Aktif</label>
                  <input
                    type="tel" name="phone"
                    value={form.phone} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    placeholder="08xxxxxxxxxx"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nomor Rekening (Untuk Refund/Reward)</label>
                  <input
                    type="text" name="bankAccount"
                    value={form.bankAccount} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    placeholder="Nama Bank - Nomor Rekening"
                  />
                  {errors.bankAccount && <p className="text-red-500 text-xs mt-1">{errors.bankAccount}</p>}
                </div>
              </div>
            </div>

            {/* Schedule */}
            <div>
              <h3 className="text-lg font-bold mb-4 border-b pb-2">Jadwal Latihan (Integrasi Kalender)</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Pilih Lokasi & Lapangan</label>
                  <select
                    name="location" value={form.location} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                  >
                    <option value="">-- Pilih Lapangan --</option>
                    {LOCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Tanggal</label>
                    <input
                      type="date" name="date" min={today}
                      value={form.date} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Jam Mulai</label>
                    <select
                      name="time" value={form.time} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    >
                      <option value="">-- Jam --</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>{t} WIB</option>
                      ))}
                    </select>
                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Durasi</label>
                    <select
                      name="duration" value={form.duration} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-tennis-green focus:border-transparent transition-all"
                    >
                      <option value="">-- Durasi --</option>
                      {DURATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="bg-tennis-green/10 border border-tennis-green/30 rounded-xl p-4 flex gap-4 text-sm">
              <svg className="w-6 h-6 text-[#9BB810] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-700">Tombol di bawah akan mengarahkan ke Simulasi <strong>Payment Gateway</strong>. Setelah sukses, Anda akan menerima <strong>Bukti Tiket</strong> dan mendapat opsi tombol GPS untuk menghidupkan mesin.</p>
            </div>

            <button type="submit" className="w-full pill-btn pill-btn-primary py-4 text-lg">
              Bayar via Payment Gateway
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}

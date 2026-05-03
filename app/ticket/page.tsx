"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function TicketPage() {
  const router = useRouter();
  const [ticket, setTicket] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [machineStatus, setMachineStatus] = useState<"OFF" | "STARTING" | "ON">("OFF");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Load ticket from mock DB (localStorage)
    const stored = localStorage.getItem("courtfeeder_ticket");
    if (stored) {
      setTicket(JSON.parse(stored));
    } else {
      router.push("/booking");
    }
    setLoading(false);
  }, [router]);

  const handleStartMachine = async () => {
    if (machineStatus === "ON") return;
    
    setMachineStatus("STARTING");
    setErrorMessage("");

    try {
      // API TRACCAR / SINOTRACK PRO Simulation
      const response = await fetch("/api/traccar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deviceId: "mesin_01",
          command: "engineResume",
          action: "START_MACHINE"
        })
      });

      const result = await response.json();

      if (result.success) {
        setMachineStatus("ON");
        const updatedTicket = { ...ticket, machineActive: true };
        localStorage.setItem("courtfeeder_ticket", JSON.stringify(updatedTicket));
        setTicket(updatedTicket);
      } else {
        throw new Error(result.message);
      }
    } catch (err: any) {
      setErrorMessage("Gagal menyalakan mesin via API GPS: " + err.message);
      setMachineStatus("OFF");
    }
  };

  if (loading) return <div className="min-h-screen bg-off-white flex items-center justify-center">Loading...</div>;
  if (!ticket) return null;

  return (
    <main className="min-h-screen bg-off-white text-slate-900 pt-32 pb-24">
      <Navbar />
      
      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href={`https://wa.me/6289998887776?text=Halo%20Admin,%20saya%20butuh%20bantuan%20dengan%20Booking%20ID%20${ticket?.bookingId}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="font-bold text-sm">Hubungi CS</span>
      </a>
      
      <section className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Bukti Pembayaran & Tiket</h1>
          <p className="text-slate-500">Tunjukkan bukti ini sebagai reminder, dan gunakan halaman ini untuk menyalakan mesin.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-4xl shadow-lg border border-slate-200 overflow-hidden"
        >
          {/* Header Ticket */}
          <div className="bg-court-green p-8 text-white relative">
            {/* Reward Points Badge */}
            <div className="absolute top-6 right-6 bg-yellow-400 text-slate-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              +100 Point Reward
            </div>

            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
              <div>
                <p className="text-tennis-green text-sm font-bold uppercase tracking-wider mb-1">Lokasi Latihan (Integrasi Maps)</p>
                <h2 className="text-2xl font-black">{ticket.location}</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-1">ID Booking</p>
                <p className="font-mono font-bold">{ticket.bookingId}</p>
              </div>
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Penyewa</p>
                <p className="font-bold">{ticket.name}</p>
              </div>
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Jadwal</p>
                <p className="font-bold">{ticket.date} • {ticket.time}</p>
              </div>
              <div>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Durasi</p>
                <p className="font-bold">{ticket.duration}</p>
              </div>
            </div>
          </div>

          {/* IoT Control Panel */}
          <div className="p-8 md:p-12 text-center bg-slate-50">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Kontrol GPS Traccar / Sinotrack</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Setelah waktu booking dimulai pada Hari H, tekan tombol di bawah. Sistem API akan otomatis mengirim perintah ON ke mesin.
              </p>
            </div>

            {/* Status Indicator */}
            <div className="flex justify-center mb-8">
              {machineStatus === "OFF" && (
                <div className="flex items-center gap-2 bg-slate-200 text-slate-600 px-4 py-2 rounded-full text-sm font-bold">
                  <span className="w-2.5 h-2.5 bg-slate-400 rounded-full"></span>
                  MESIN OFF
                </div>
              )}
              {machineStatus === "STARTING" && (
                <div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-bold">
                  <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping"></span>
                  MENGIRIM API COMMAND...
                </div>
              )}
              {machineStatus === "ON" && (
                <div className="flex items-center gap-2 bg-tennis-green/20 text-court-green px-4 py-2 rounded-full text-sm font-bold border border-tennis-green">
                  <span className="w-2.5 h-2.5 bg-[#10B981] rounded-full animate-pulse"></span>
                  MESIN AKTIF (Waktu Berjalan)
                </div>
              )}
            </div>

            {/* The Big Button */}
            <button
              onClick={handleStartMachine}
              disabled={machineStatus !== "OFF"}
              className={`w-full md:w-auto min-w-[250px] inline-flex flex-col items-center justify-center p-6 rounded-4xl transition-all duration-300 shadow-xl ${
                machineStatus === "OFF" 
                  ? "bg-tennis-green text-court-green hover:bg-[#c2dc28] hover:scale-105 active:scale-95" 
                  : machineStatus === "STARTING"
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-[#10B981] text-white cursor-not-allowed"
              }`}
            >
              <svg className={`w-12 h-12 mb-2 ${machineStatus === "STARTING" ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {machineStatus === "OFF" ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                ) : machineStatus === "STARTING" ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                )}
              </svg>
              <span className="font-black text-xl tracking-wider">
                {machineStatus === "OFF" ? "START MESIN VIA GPS" : machineStatus === "STARTING" ? "MEMPROSES TRACCAR..." : "SEDANG BERJALAN"}
              </span>
            </button>

            {errorMessage && (
              <p className="text-red-500 text-sm mt-4 font-medium">{errorMessage}</p>
            )}
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}

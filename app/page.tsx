import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen pt-32 relative selection:bg-tennis-green selection:text-slate-900">
      <Navbar />

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/6289998887776" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 mb-20">
        <div className="bg-white rounded-4xl md:rounded-[3rem] p-8 md:p-16 shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          
          {/* Text Content */}
          <div className="md:w-1/2 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Pusat Pelatihan Tenis Pintar
            </div>
            
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
              Tingkatkan <br /> Permainan Anda <br />
              <span className="text-court-green">Lebih Jauh.</span>
            </h1>
            
            <p className="text-slate-500 text-lg mb-8 max-w-md leading-relaxed">
              Sewa mesin pelontar bola otomatis (Badminton, Tenis, Padel). Cukup scan QR di mesin, bayar, dan kontrol langsung dari HP Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/booking" className="pill-btn pill-btn-primary group">
                Mulai Latihan
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* APP DOWNLOAD */}
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase mb-3">Tersedia di Aplikasi:</p>
              <div className="flex gap-3">
                <div className="bg-slate-900 text-white flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer hover:bg-slate-800 transition">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.341c-.024-3.567 2.923-5.289 3.056-5.372-1.657-2.42-4.225-2.753-5.138-2.802-2.19-.221-4.275 1.288-5.394 1.288-1.122 0-2.831-1.252-4.636-1.218-2.359.034-4.536 1.373-5.751 3.486-2.463 4.26-1.528 10.422.885 13.918 1.182 1.714 2.585 3.633 4.417 3.565 1.761-.068 2.433-1.137 4.567-1.137 2.115 0 2.748 1.137 4.586 1.099 1.895-.035 3.097-1.748 4.26-3.461 1.348-1.972 1.905-3.882 1.93-3.984-.042-.016-3.733-1.433-3.758-5.352"/></svg>
                  <div className="text-left"><p className="text-[0.6rem] leading-none text-slate-300">Download on the</p><p className="text-sm font-bold leading-tight">App Store</p></div>
                </div>
                <div className="bg-slate-900 text-white flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer hover:bg-slate-800 transition">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.986 1.986 0 0 1-.58-.937c-.015-.054-.03-.109-.03-.166V2.917c0-.057.015-.112.03-.166a1.986 1.986 0 0 1 .58-.937zM4.673 1.12c.18-.088.375-.138.572-.14.195.002.389.052.568.142l11.411 6.643-3.082 3.082-9.469-9.727zM20.25 10.608l-1.927-1.121-3.411 3.411 3.411 3.411 1.927-1.121c.54-.316.877-.89.877-1.517v-.125c0-.626-.337-1.201-.877-1.517v.579zM16.143 14.053l-11.47 6.68c-.18.09-.374.14-.568.142-.197-.002-.392-.052-.572-.14L13.06 10.97l3.083 3.083z"/></svg>
                  <div className="text-left"><p className="text-[0.6rem] leading-none text-slate-300">GET IT ON</p><p className="text-sm font-bold leading-tight">Google Play</p></div>
                </div>
              </div>
            </div>
          </div>

          {/* Image / Graphic Side */}
          <div className="md:w-1/2 w-full h-[400px] md:h-[500px] bg-slate-100 rounded-3xl relative overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=800&auto=format&fit=crop" 
              alt="Tennis Court" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-br from-tennis-green/40 to-court-green/60 z-0"></div>
            
            {/* Visual QR Code Mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <div className="bg-white p-3 md:p-4 rounded-3xl shadow-2xl transform transition-transform duration-500 group-hover:scale-110 flex flex-col items-center border-4 border-tennis-green">
                <svg className="w-24 h-24 md:w-32 md:h-32 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM17 17h2v2h-2zM19 19h2v2h-2zM15 19h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2z" />
                </svg>
                <div className="mt-2 text-xs font-black tracking-widest text-slate-900">SCAN ME</div>
              </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center w-full">
              <div className="bg-white/95 backdrop-blur px-6 py-3 rounded-full shadow-xl text-sm font-bold text-slate-800 flex items-center gap-3">
                <span className="w-3 h-3 bg-tennis-green rounded-full animate-pulse shadow-[0_0_8px_#D4ED31]"></span>
                Scan QR Terintegrasi GPS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PANDUAN PENGGUNAAN (TUTORIAL & MANUAL) */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 mb-20">
        <div className="bg-court-green text-white rounded-3xl p-10 md:p-14 shadow-lg border border-court-green/20">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-black mb-2">Panduan & Tata Tertib</h2>
              <p className="text-tennis-green">Pelajari cara aman dan benar menggunakan mesin.</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl hover:bg-white/20 transition cursor-pointer flex flex-col items-center text-center">
              <svg className="w-12 h-12 mb-4 text-tennis-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="font-bold mb-1">Video Tutorial</h3>
              <p className="text-xs text-white/70">Cara setting bola dan arah</p>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl hover:bg-white/20 transition cursor-pointer flex flex-col items-center text-center">
              <svg className="w-12 h-12 mb-4 text-tennis-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              <h3 className="font-bold mb-1">Manual PDF</h3>
              <p className="text-xs text-white/70">Unduh buku panduan operasional</p>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl hover:bg-white/20 transition cursor-pointer flex flex-col items-center text-center">
              <svg className="w-12 h-12 mb-4 text-tennis-green" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <h3 className="font-bold mb-1">House Rules</h3>
              <p className="text-xs text-white/70">Aturan pemakaian & larangan</p>
            </div>
          </div>
        </div>
      </section>

      {/* REWARD, LEADERBOARD, & REFERRAL */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Peringkat & Hadiah</h2>
          <p className="text-slate-500">Kumpulkan poin dari setiap transaksi dan berkompetisi di Leaderboard!</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center">
            <div className="w-16 h-16 mx-auto bg-slate-50 text-court-green rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Leaderboard</h3>
            <p className="text-sm text-slate-500 mb-4">Jadilah pemain paling aktif bulan ini dan raih gelar MVP CourtFeeder.</p>
            <button className="pill-btn pill-btn-outline text-xs w-full">Lihat Peringkat</button>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center">
            <div className="w-16 h-16 mx-auto bg-slate-50 text-court-green rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Point Reward</h3>
            <p className="text-sm text-slate-500 mb-4">Tukar poin transaksi Anda dengan gratis jam pemakaian / merchandise.</p>
            <button className="pill-btn pill-btn-outline text-xs w-full">Katalog Hadiah</button>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-tennis-green text-slate-900 text-[0.6rem] font-bold px-3 py-1 rounded-bl-lg">PROMO HOT</div>
            <div className="w-16 h-16 mx-auto bg-slate-50 text-court-green rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Referral Bonus</h3>
            <p className="text-sm text-slate-500 mb-4">Ajak teman berlatih, dapatkan tambahan saldo gratis untuk Anda & teman.</p>
            <button className="pill-btn pill-btn-dark text-xs w-full">Bagikan Kode</button>
          </div>
        </div>
      </section>

      {/* PRICING SECTION DENGAN PROMO TERBATAS */}
      <section id="pricing" className="bg-slate-900 py-24 text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">Paket Promo <span className="text-tennis-green">Bulan Ini</span></h2>
              <p className="text-slate-400 max-w-md">Promo berlangganan terbatas. Dapatkan bonus poin berlipat ganda bulan ini.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            {[
              {
                name: "Sesi Reguler",
                price: "Rp 100.000",
                time: "1 Jam",
                benefits: ["Akses 1 Lapangan Indoor", "1 Mesin Pelontar Bola", "Remote Control GPS via Web", "Dapat 100 Poin Reward"]
              },
              {
                name: "Paket Langganan (1 Bulan)",
                price: "Rp 850.000",
                time: "10 Jam",
                highlight: true,
                badge: "Diskon 15%",
                benefits: ["Bebas Pilih Jadwal (10 Jam)", "Akses Semua Fitur Mesin", "Dapat 1.500 Poin Reward", "Gratis Merchandise CourtFeeder"]
              }
            ].map((pkg, i) => (
              <div key={i} className={`p-10 rounded-3xl relative overflow-hidden ${pkg.highlight ? 'bg-tennis-green text-slate-900' : 'bg-slate-800 text-white'}`}>
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl">
                    {pkg.badge}
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="mb-8 flex items-baseline gap-2">
                  <span className="text-4xl font-black">{pkg.price}</span>
                  <span className={`font-semibold ${pkg.highlight ? 'text-slate-700' : 'text-slate-400'}`}>/ {pkg.time}</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {pkg.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm font-medium">
                      <svg className={`w-5 h-5 ${pkg.highlight ? 'text-slate-900' : 'text-court-green'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
                
                <Link href="/booking" className={`pill-btn w-full ${pkg.highlight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-900 hover:bg-slate-100'}`}>
                  Booking Jadwal
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOKASI MAPS */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Lokasi Lapangan Tersedia</h2>
          <p className="text-slate-500">Temukan mesin CourtFeeder di lapangan terdekat Anda.</p>
        </div>
        <div className="w-full h-[400px] bg-slate-200 rounded-3xl overflow-hidden border border-slate-300">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.03920953842!2d106.7454231649646!3d-6.229728028751532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
            width="100%" height="100%" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </section>

      <Footer />
    </main>
  );
}

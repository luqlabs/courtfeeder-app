export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-slate-900 text-[#D4ED31] rounded-full flex items-center justify-center font-black text-sm">
              CF
            </div>
            <span className="font-bold text-slate-900 text-lg">CourtFeeder</span>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            Merevolusi cara Anda berlatih tenis. Pesan, bayar, dan kontrol mesin pelontar bola secara mandiri dengan integrasi IoT canggih.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-900 mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><a href="/" className="hover:text-slate-900 transition-colors">Beranda</a></li>
            <li><a href="/booking" className="hover:text-slate-900 transition-colors">Booking Lapangan</a></li>
            <li><a href="/ticket" className="hover:text-slate-900 transition-colors">Dashboard IoT</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><a href="https://wa.me/6289998887776" className="hover:text-[#10B981] transition-colors">WhatsApp Bantuan</a></li>
            <li>Syarat & Ketentuan</li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400">
        <p>© 2026 CourtFeeder by LQ. All rights reserved.</p>
        <p>Elevate Your Game.</p>
      </div>
    </footer>
  );
}

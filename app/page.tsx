"use client";

import { Smartphone, Wallet, Coins, Send, QrCode, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.2-18 11.6 7.2.1 13.2-4.7 12.4-12.6-2-.1-3.4-1.2-4.2-3.4 1.2 1.3 2.6 1.9 3.9 1.6.1-.8.4-1.3 1-1.6 0 1.2.3 2.1.8 2.7 1.2.5 2.1.5 3.3.1z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-[#4C2A86] font-bold text-2xl tracking-tight">OVO</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
        <a href="#" className="hover:text-[#4C2A86] transition-colors">Beranda</a>
        <a href="#fitur" className="hover:text-[#4C2A86] transition-colors">Fitur</a>
        <a href="#promo" className="hover:text-[#4C2A86] transition-colors">Promo</a>
      </div>
      <button
        className="bg-[#4C2A86] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#371d62] transition-all shadow-md shadow-purple-200">
        Download
      </button>
    </div>
  </nav>
);

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
  >
    <div
      className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-50 transition-colors">
      <Icon className="text-[#4C2A86] w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{desc}</p>
  </motion.div>
);

const PromoCard = ({ title, discount, category }: { title: string, discount: string, category: string }) => (
  <div
    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4C2A86] to-[#6b3fb3] p-8 text-white h-64 flex flex-col justify-end group cursor-pointer">
    <div
      className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
      {category}
    </div>
    <p className="text-purple-200 font-medium mb-1">{title}</p>
    <h3 className="text-3xl font-bold">{discount}</h3>
    <div
      className="mt-4 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
      Cek Promo <ArrowRight size={16} />
    </div>
  </div>
);

const AppleStyleOvoFooter = () => (
  <footer className="bg-[#F5F5F7] text-[#1D1D1F] pt-20 pb-10 px-6 font-normal">
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-sm text-[#6E6E73] space-y-2 border-b border-[#D2D2D7] pb-8">
        <p>Langganan OVO Invest mungkin memerlukan biaya tambahan. OVO PayLater hanya tersedia untuk pengguna
          terpilih.</p>
        <p>Layanan OVO Invest dan OVO Protect disediakan oleh pihak ketiga. OVO (PT Visionet Internasional) tidak
          bertanggung jawab atas layanan tersebut.</p>
        <p>Fitur, promosi, dan cashback dapat berubah sewaktu-waktu dan mungkin tidak tersedia di semua
          wilayah.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-x-6 gap-y-12 text-sm">
        <div className="space-y-4">
          <h3 className="font-bold text-[#4C2A86]">Produk OVO</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline">OVO Cash</a></li>
            <li><a href="#" className="hover:underline">OVO Points</a></li>
            <li><a href="#" className="hover:underline">OVO Invest</a></li>
            <li><a href="#" className="hover:underline">OVO PayLater</a></li>
            <li><a href="#" className="hover:underline">OVO Protect</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-[#4C2A86]">Fitur & Layanan</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline">Transfer Uang</a></li>
            <li><a href="#" className="hover:underline">QRIS Payment</a></li>
            <li><a href="#" className="hover:underline">Tagihan & Pulsa</a></li>
            <li><a href="#" className="hover:underline">Donasi Digital</a></li>
            <li><a href="#" className="hover:underline">Top Up OVO</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-[#4C2A86]">Perusahaan</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline">Tentang Kami</a></li>
            <li><a href="#" className="hover:underline">Karir OVO</a></li>
            <li><a href="#" className="hover:underline">Blog Resmi</a></li>
            <li><a href="#" className="hover:underline">Kontak Media</a></li>
            <li><a href="#" className="hover:underline">Hubungi Kami</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-[#4C2A86]">Hukum & Keamanan</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:underline">Syarat & Ketentuan</a></li>
            <li><a href="#" className="hover:underline">Kebijakan Privasi</a></li>
            <li><a href="#" className="hover:underline">Pusat Keamanan</a></li>
            <li><a href="#" className="hover:underline">Penipuan Online</a></li>

          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-[#4C2A86]">Hubungi Kami</h3>
          <ul className="space-y-5 text-gray-700">
            <li className="flex items-start gap-4">
              <div
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-[#00D094]" />
              </div>
              <span>Jakarta Selatan, DKI Jakarta<br />Indonesia</span>
            </li>
            <li className="flex items-center gap-4">
              <div
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                <Phone size={18} className="text-[#00D094]" />
              </div>
              <span>1500 696 <br /><span className="text-xs">Customer Support</span></span>
            </li>
            <li className="flex items-center gap-4">
              <div
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                <Mail size={18} className="text-[#00D094]" />
              </div>
              <span>cs@ovo.id</span>
            </li>
          </ul>
          <div className="flex gap-4">
            <a href="#"
              className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#4C2A86] transition-colors">
              <FacebookIcon />
            </a>
            <a href="#"
              className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#4C2A86] transition-colors">
              <TwitterIcon />
            </a>
            <a href="#"
              className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#4C2A86] transition-colors">
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="text-xs text-[#6E6E73] space-y-4 pt-12 border-t border-[#D2D2D7]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-x-6 gap-y-4">
          <p>© 2026 OVO (PT Visionet Internasional). Naziehan Labieb</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a href="#" className="hover:underline">Kebijakan Privasi</a>
            <a href="#" className="hover:underline">Syarat Penggunaan</a>
            <a href="#" className="hover:underline">Legal</a>
            <a href="#" className="hover:underline">Peta Situs</a>
            <p>Indonesia</p>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-white font-sans text-slate-900 selection:bg-purple-100 selection:text-[#4C2A86]">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Satu Aplikasi untuk <span className="text-[#4C2A86]">Semua Transaksi</span> Anda
            </h1>
            <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
              Bayar tagihan, transfer uang, hingga investasi jadi lebih praktis. Nikmati kemudahan bertransaksi
              dengan aman dalam satu genggaman.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-transform flex items-center gap-3">
                <Smartphone size={20} /> Download Sekarang
              </button>
              <button
                className="bg-gray-100 text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition-colors">
                Pelajari Fitur
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div
              className="w-full aspect-square bg-gradient-to-tr from-purple-100 to-indigo-50 rounded-full absolute -z-10 blur-3xl opacity-60"></div>
            <Image
              src="/images/ovo2.jpg"
              alt="OVO Nabung"
              width={500}
              height={600}
              className="w-full max-w-md mx-auto drop-shadow-2xl rounded-[2rem]"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section className="w-full">
        <div className="relative aspect-[16/10] w-full overflow-hidden shadow-lg">
          <Image
            src="/images/ovo4.png"
            alt="Banner OVO"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section id="fitur" className="py-24 bg-gray-50/50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Layanan Terintegrasi</h2>
            <p className="text-gray-500">Semua yang kamu butuhkan untuk kelola finansial harian.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={Wallet}
              title="OVO Cash"
              desc="Simpan dana dengan aman untuk transaksi di jutaan merchant pilihan."
            />
            <FeatureCard
              icon={Coins}
              title="OVO Points"
              desc="Kumpulkan point dari setiap transaksi dan gunakan kembali sebagai alat bayar."
            />
            <FeatureCard
              icon={Send}
              title="Transfer"
              desc="Kirim uang antar pengguna OVO atau ke rekening bank mana saja dengan instan."
            />
            <FeatureCard
              icon={QrCode}
              title="QRIS"
              desc="Bayar apa saja cukup dengan scan kode QRIS lewat kamera smartphone kamu."
            />
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="relative aspect-[16/6] w-full overflow-hidden shadow-lg">
          <Image
            src="/images/ovo5.png"
            alt="Banner OVO"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section id="promo" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">Promo & Cashback Menarik</h2>
              <p className="text-gray-500">Jangan lewatkan kesempatan hemat setiap harinya.</p>
            </div>
            <button className="text-[#4C2A86] font-bold flex items-center gap-2 hover:underline">
              Lihat Semua Promo <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <PromoCard category="Merchant" title="Cashback Jajan Sore" discount="Hingga 30%" />
            <PromoCard category="Tagihan" title="Diskon Listrik & Air" discount="Potongan Rp25rb" />
            <PromoCard category="Hiburan" title="Nonton Hemat Cinema" discount="Buy 1 Get 1 Free" />
          </div>
        </div>
      </section>

      <AppleStyleOvoFooter />
    </div>
  );
}
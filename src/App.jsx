import React, { useState, useEffect } from 'react';
import { 
  Check, ArrowRight, Clock, Users, Star, 
  Menu, X, Instagram, Linkedin, Twitter, Facebook,
  GraduationCap, Phone, MessageCircle
} from 'lucide-react';
import RegistrationModal from './RegistrationModal';
import PaymentModal from './PaymentModal';

const PromoBanner = () => (
  <div className="w-full bg-gradient-to-r from-blue-600 to-secondary text-white text-xs md:text-sm py-2 px-4 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 shadow-md relative z-40 animate-fadeIn">
    <p className="font-medium text-center leading-tight">
      🎉 Promo Spesial! Diskon 50% untuk Coaching Intensif.
    </p>
    <a 
      href="https://smi.multipriority.com/" 
      className="whitespace-nowrap bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-bold transition-colors flex items-center gap-1"
    >
      Daftar Sekarang →
    </a>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 flex flex-col">
      <nav className={`w-full transition-all duration-300 relative z-50 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/images/smi.jpeg" alt="Sekolah Mentor Indonesia Logo" className="w-10 h-10 object-contain" />
            <div className={`font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-primary' : 'text-primary'}`}>
              Sekolah Mentor Indonesia
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="https://smi.multipriority.com/" className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors">Program</a>
            <a href="https://smi.multipriority.com/#about-smi" className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors">Tentang Kami</a>
            <a href="https://smi.multipriority.com/#testimoni" className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors">Testimoni</a>
            <a 
              href="https://wa.me/6281915020498"
              target="_blank"
              rel="noopener noreferrer" 
              className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-blue-900/20"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col gap-4 border-t border-gray-100 md:hidden z-50">
            <a href="https://smi.multipriority.com/" className="text-base font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Program</a>
            <a href="https://smi.multipriority.com/#about-smi" className="text-base font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Tentang Kami</a>
            <a href="https://smi.multipriority.com/#testimoni" className="text-base font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Testimoni</a>
            <a href="https://wa.me/6281915020498" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-secondary" onClick={() => setMobileMenuOpen(false)}>Hubungi Kami</a>
          </div>
        )}
      </nav>
      <PromoBanner />
    </header>
  );
};

const Hero = () => (
  <section className="relative pt-52 pb-32 px-6 md:px-12 overflow-hidden">
    {/* Background Decorations */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none">
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-blob"></div>
      <div className="absolute top-40 -left-20 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-blob animation-delay-2000"></div>
    </div>

    <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-medium text-secondary bg-blue-50 border border-blue-100 rounded-full shadow-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
        </span>
        Tingkatkan Karier Anda Hari Ini
      </div>
      
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight tracking-tight max-w-5xl">
        Solusi Belajar Berkah <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-600">Bersama Mentor Terpercaya</span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
        Sekolah Mentor Indonesia menyediakan ekosistem belajar komprehensif mulai dari self-paced learning hingga coaching intensif untuk akselerasi karier Anda.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <a 
          href="https://smi.multipriority.com/" 
          className="group px-8 py-4 bg-secondary text-white font-semibold rounded-full hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-1"
        >
          Lihat Program 
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <a 
          href="https://wa.me/6281915020498" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-8 py-4 bg-white text-slate-700 font-semibold rounded-full border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center shadow-sm hover:shadow-md"
        >
          Konsultasi Dulu
        </a>
      </div>

      {/* Social Proof / Stats (Optional) */}
      <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
         {/* Placeholder for partner logos or simple text stats */}
         <div className="text-sm font-semibold text-gray-400">TRUSTED BY 1,200+ STUDENTS</div>
      </div>
    </div>
  </section>
);

const ProductCard = ({ title, desc, benefits, cta, isHighlight, price, originalPrice, unit, limited, openRegistrationModal }) => (
  <div className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 group h-full ${
    isHighlight 
      ? 'bg-white border-2 border-accent shadow-2xl scale-100 md:scale-105 z-10' 
      : 'bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1'
  }`}>
    {isHighlight && (
      <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-accent text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-orange-500/30 flex items-center gap-1 whitespace-nowrap">
        <Star size={14} fill="white" /> Ramadhan Skill Up
      </div>
    )}
    
    <div className="mb-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed min-h-[40px]">{desc}</p>
    </div>
    
    {price && (
      <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100 group-hover:border-blue-50 transition-colors">
        <div className="text-gray-400 line-through text-sm font-bold mb-1">Rp {originalPrice}</div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold text-gray-900">Rp</span>
          <span className="text-4xl font-extrabold text-gray-900 tracking-tight">{price}</span>
          {unit && <span className="text-sm font-medium text-gray-500">{unit}</span>}
        </div>
        {limited && (
          <div className="flex items-center gap-1.5 text-accent text-xs font-bold mt-3 bg-orange-50 w-fit px-3 py-1.5 rounded-full border border-orange-100">
            <Clock size={12} /> 10 slot terbatas
          </div>
        )}
      </div>
    )}

    <ul className="space-y-4 mb-10 flex-1">
      {benefits.map((benefit, idx) => (
        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
          <div className={`mt-0.5 p-1 rounded-full shrink-0 ${isHighlight ? 'bg-orange-100 text-accent' : 'bg-blue-50 text-secondary'}`}>
            <Check size={12} strokeWidth={4} />
          </div>
          <span className="font-medium leading-tight">{benefit}</span>
        </li>
      ))}
    </ul>

    <div className="mt-auto">
      <button 
        onClick={() => openRegistrationModal({ title, price, originalPrice, unit })}
        className={`w-full py-4 px-6 rounded-xl font-bold text-center transition-all duration-300 block ${
          isHighlight 
            ? 'bg-accent text-white hover:bg-orange-600 shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30' 
            : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/10'
        }`}
      >
        {cta}
      </button>
      {isHighlight && (
        <a href="https://wa.me/6281915020498" className="mt-3 block text-center text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors">
          Butuh info lebih lanjut? Konsultasi Dulu
        </a>
      )}
    </div>
  </div>
);

const Products = ({ openRegistrationModal }) => (
  <section id="programs" className="py-24 px-6 md:px-12 bg-slate-50/50">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Pilih Program Sesuai Kebutuhan</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Dari belajar mandiri hingga bimbingan intensif, kami punya solusi untuk setiap tahap perjalanan karier Anda.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
        {/* Program Belajar */}
        <ProductCard 
          title="Program Belajar"
          desc="Akses komunitas dan materi dasar."
          price="50.000"
          originalPrice="150.000"
          benefits={[
            "Akses komunitas kreator SMI (seumur hidup)",
            "Event online / offline tanpa batas",
            "Zoom meet sharing & diskusi",
            "Konten eksklusif premium",
            "Networking antar kreator",
            "Akses webinar dan group selamanya"
          ]}
          cta="Pilih Program Belajar"
          openRegistrationModal={openRegistrationModal}
        />

        {/* Mentoring */}
        <ProductCard 
          title="Mentoring"
          desc="Bimbingan intensif personal."
          price="100.000"
          originalPrice="300.000"
          unit="/jam"
          benefits={[
            "Konsultasi langsung 1-on-1",
            "Review akun & konten",
            "Penentuan niche & strategi growth",
            "Jadwal fleksibel (by appointment)",
            "Bisa online atau offline"
          ]}
          cta="Pilih Mentoring"
          openRegistrationModal={openRegistrationModal}
        />

        {/* Coaching */}
        <ProductCard 
          title="Coaching"
          desc="Solusi pelatihan dan pengembangan SDM perusahaan secara komprehensif."
          benefits={[
            "Konsultasi awal dengan admin SMI",
            "Analisis kebutuhan perusahaan",
            "Materi custom sesuai kebutuhan",
            "Mentor profesional SMI",
            "Workshop, event, atau internal training",
            "Kontrak & kerja sama resmi"
          ]}
          cta="Hubungi Kami"
          isHighlight={true}
          price="5.000.000"
          unit="/sesi"
          originalPrice="10.000.000"
          limited={true}
          openRegistrationModal={openRegistrationModal}
        />
      </div>
    </div>
  </section>
);

const DecisionHelper = () => (
  <section className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
    <div className="max-w-5xl mx-auto relative z-10">
      <div className="bg-slate-900 rounded-[2rem] p-8 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-slate-900/20 overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="flex-1 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-tight">Bingung Pilih yang Mana?</h2>
          <div className="space-y-5">
            <div className="flex items-center gap-4 text-slate-300 bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="w-3 h-3 rounded-full bg-secondary shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              <p className="text-sm md:text-base">Baru mulai belajar? <span className="text-white font-semibold ml-1">Program Belajar</span></p>
            </div>
            <div className="flex items-center gap-4 text-slate-300 bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="w-3 h-3 rounded-full bg-secondary shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              <p className="text-sm md:text-base">Sudah jalan tapi butuh arahan? <span className="text-white font-semibold ml-1">Mentoring</span></p>
            </div>
            <div className="flex items-center gap-4 text-slate-300 bg-white/5 p-4 rounded-xl border border-white/10 ring-1 ring-accent/50">
              <div className="w-3 h-3 rounded-full bg-accent shrink-0 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
              <p className="text-sm md:text-base">Ingin hasil cepat & serius? <span className="text-accent font-bold ml-1">Coaching</span></p>
            </div>
          </div>
        </div>
        <div className="shrink-0 relative z-10 flex flex-col items-center gap-4">
          <a 
            href="https://wa.me/6281234567890" 
            className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 inline-flex items-center gap-2 shadow-lg"
          >
            Konsultasi Gratis <ArrowRight size={20} className="text-secondary" />
          </a>
          <a 
            href="https://smi.multipriority.com/" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            Lihat Program Kami
          </a>
        </div>
      </div>
    </div>
  </section>
);

const TikTokIcon = ({ size = 18, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="currentColor"
    className={`bi bi-tiktok ${className}`}
    viewBox="0 0 16 16"
  >
    <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
  </svg>
);

const Footer = () => (
  <footer id="contact" className="bg-slate-950 text-slate-300 py-16 px-6 md:px-12 border-t border-slate-900">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
      <div className="md:col-span-1">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={20} />
          </div>
          <h3 className="font-bold text-xl text-white tracking-tight">SMI</h3>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          Platform pengembangan karier terpercaya untuk mahasiswa dan fresh graduate Indonesia.
        </p>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/sekolahmentor.id" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
            <Instagram size={18} />
          </a>
          <a href="https://www.tiktok.com/@growwithsmi" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
            <TikTokIcon size={18} />
          </a>
          <a href="https://www.facebook.com/people/SekolahMentorindonesia/61586519255658/?rdid=f73BuGpu6C4otH1b&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16kGyY5br5%2F" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-secondary hover:text-white transition-all">
            <Facebook size={18} />
          </a>
        </div>
      </div>
      
      <div>
        <h4 className="text-white font-bold mb-6">Program</h4>
        <ul className="space-y-4 text-sm">
          <li><a href="#" className="hover:text-secondary transition-colors">Program Belajar</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Mentoring 1-on-1</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Career Coaching</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Webinar Series</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6">Perusahaan</h4>
        <ul className="space-y-4 text-sm">
          <li><a href="#" className="hover:text-secondary transition-colors">Tentang Kami</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Kisah Sukses</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Menjadi Mentor</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Kontak</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-3">
            <MessageCircle size={18} className="text-slate-500" />
            <a href="https://wa.me/6281915020498" className="hover:text-white transition-colors font-medium">+62 819-1502-0498</a>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="text-slate-500" />
            <a href="tel:+6281915020498" className="hover:text-white transition-colors font-medium">+62 819-1502-0498</a>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-slate-500">Email:</span>
            <a href="mailto:sekolahmentorindonesia@gmail.com" className="hover:text-white transition-colors font-medium">sekolahmentorindonesia@gmail.com</a>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-slate-500">Lokasi:</span>
            <span className="text-slate-300">Kabupaten Bekasi, Indonesia</span>
          </li>
        </ul>
      </div>
    </div>
    
    <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
      <p>&copy; {new Date().getFullYear()} Sekolah Mentor Indonesia. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

const PromoPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-popup">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-slate-500 hover:bg-white hover:text-slate-900 transition-all"
        >
          <X size={20} />
        </button>
        
        {/* Image Section */}
        <div className="w-full md:w-1/2 relative h-48 md:h-auto">
          <img 
              src="/images/smiteam.jpeg" 
              alt="Sekolah Mentor Indonesia Team" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r"></div>
          <div className="absolute bottom-6 left-6 text-white md:hidden">
            <p className="text-sm font-medium opacity-90">Special Offer</p>
            <h3 className="text-2xl font-bold">Coaching Exclusive</h3>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold tracking-wide uppercase mb-4">
              Limited Time Offer
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
              Tingkatkan Potensi Tim Anda dengan <span className="text-blue-600">Executive Coaching</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Dapatkan sesi konsultasi gratis selama 30 menit bersama mentor ahli kami. Temukan strategi terbaik untuk pertumbuhan bisnis Anda.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a 
              href="https://wa.me/6281915020498?text=Halo%20SMI,%20saya%20tertarik%20dengan%20promo%20coaching" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-blue-600 text-white font-bold rounded-xl text-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              Ambil Promo Sekarang <ArrowRight size={18} />
            </a>
            <button 
              onClick={onClose}
              className="w-full py-4 px-6 bg-slate-50 text-slate-500 font-semibold rounded-xl text-center hover:bg-slate-100 transition-all"
            >
              Nanti Saja
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [registrationData, setRegistrationData] = useState(null);
  const [isPromoPopupOpen, setIsPromoPopupOpen] = useState(false); // State for promo popup

  useEffect(() => {
    // Open promo popup after 2 seconds
    const timer = setTimeout(() => {
      setIsPromoPopupOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const openRegistrationModal = (product) => {
    setSelectedProduct(product);
    setRegistrationModalOpen(true);
  };

  const closeRegistrationModal = () => {
    setRegistrationModalOpen(false);
    setSelectedProduct(null);
  };

  const handleRegistrationSubmit = (data) => {
    setRegistrationData(data);
    setRegistrationModalOpen(false);
    setPaymentModalOpen(true);
  };

  const closePaymentModal = () => {
    setPaymentModalOpen(false);
    setRegistrationData(null);
    setSelectedProduct(null);
  };

  const handlePaymentConfirmation = (formData, product) => {
    const whatsappMessage = `Halo Admin SMI, saya telah melakukan pendaftaran untuk program:\n\n` +
                            `*Produk:* ${product.title}\n` +
                            `*Harga:* Rp ${product.price}\n` +
                            `*Nama Lengkap:* ${formData.fullName}\n` +
                            `*Email:* ${formData.email}\n` +
                            `*Nomor WhatsApp:* ${formData.whatsapp}\n` +
                            `*Catatan:* ${formData.notes || '-'}\n\n` +
                            `Mohon dicek kembali. Berikut saya lampirkan FOTO BUKTI PEMBAYARAN. Terima kasih.`;
    
    const whatsappUrl = `https://wa.me/6281915020498?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    closePaymentModal();
  };

  const closePromoPopup = () => {
    setIsPromoPopupOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Products openRegistrationModal={openRegistrationModal} />
        <DecisionHelper />
        <Footer />
      </main>

      <RegistrationModal 
        isOpen={registrationModalOpen}
        onClose={closeRegistrationModal}
        onNext={handleRegistrationSubmit}
        product={selectedProduct}
      />

      {registrationData && selectedProduct && (
        <PaymentModal
          isOpen={paymentModalOpen}
          onClose={closePaymentModal}
          onConfirmPayment={handlePaymentConfirmation}
          paymentDetails={{ product: selectedProduct, formData: registrationData }}
        />
      )}

      <PromoPopup isOpen={isPromoPopupOpen} onClose={closePromoPopup} />
    </div>
  );
}

export default App;

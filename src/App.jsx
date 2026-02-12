import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Instagram, 
  ArrowRight, CheckCircle, Home, Hammer, 
  PaintBucket, Layout, ChevronRight, XCircle, MessageCircle 
} from 'lucide-react';

// --- Components ---

// 1. Navigation Bar
const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', id: 'home' },
    { name: 'Tentang Kami', id: 'about' },
    { name: 'Layanan', id: 'services' },
    { name: 'Portofolio', id: 'portfolio' },
    { name: 'Kontak', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#121212] shadow-lg border-b border-[#333]' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="text-2xl font-bold tracking-tighter cursor-pointer flex items-center group"
          onClick={() => setCurrentPage('home')}
        >
          <span className="text-white">CREW</span>
          <span className="text-[#39FF14] group-hover:shadow-[0_0_10px_#39FF14] transition-all">NUABIE</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentPage(link.id)}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors duration-300 hover:text-[#39FF14] ${currentPage === link.id ? 'text-[#39FF14] border-b-2 border-[#39FF14]' : 'text-gray-300'}`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-white">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} color="#39FF14" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#121212] border-t border-[#333] absolute w-full">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentPage(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left text-lg font-medium ${currentPage === link.id ? 'text-[#39FF14]' : 'text-white'}`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// 2. Hero Section (Home)
const HomeSection = ({ setCurrentPage }) => (
  <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    {/* Background Image Placeholder with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
        alt="Interior Background" 
        className="w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/80 via-[#121212]/60 to-[#121212]"></div>
    </div>

    <div className="container mx-auto px-6 relative z-10 text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
        Wujudkan Hunian <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#0FFF50]">
          Impian Bersama
        </span>
      </h1>
      <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
        Kontraktor Bangunan, Interior & Renovasi Terpercaya. Kami menghadirkan kualitas premium dengan sentuhan modern untuk setiap sudut ruang Anda.
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button 
          onClick={() => setCurrentPage('portfolio')}
          className="px-8 py-4 bg-[#39FF14] text-black font-bold text-lg rounded hover:bg-[#32cc12] hover:shadow-[0_0_20px_#39FF14] transition-all duration-300 flex items-center justify-center gap-2"
        >
          Lihat Karya Kami <ArrowRight size={20} />
        </button>
        <button 
          onClick={() => setCurrentPage('contact')}
          className="px-8 py-4 border border-[#39FF14] text-[#39FF14] font-bold text-lg rounded hover:bg-[#39FF14]/10 transition-all duration-300"
        >
          Konsultasi Gratis
        </button>
      </div>

      {/* Quick Service Icons */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        {[
          { icon: <Home size={32} />, title: "Bangun & Renovasi", desc: "Dari nol hingga serah terima kunci." },
          { icon: <Layout size={32} />, title: "Interior Design", desc: "Kitchen set, wardrobe, dan backdrop TV." },
          { icon: <Hammer size={32} />, title: "Konstruksi Komersial", desc: "Kantor, cafe, dan ruko modern." }
        ].map((item, idx) => (
          <div key={idx} className="bg-[#1E1E1E] p-6 rounded-lg border-l-4 border-[#39FF14] hover:translate-y-[-5px] transition-transform">
            <div className="text-[#39FF14] mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// 3. About Section
const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000", alt: "Construction Site 1", description: "Proyek pembangunan gedung bertingkat." },
  { id: 2, src: "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Modern Interior", description: "Desain interior ruang tamu modern." },
  { id: 3, src: "https://images.unsplash.com/photo-1538944570562-2c9cb7857097?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Kitchen Set", description: "Kitchen set minimalis dengan finishing HPL." },
  { id: 4, src: "/gedung-2.jpeg", alt: "Exterior Renovation", description: "Renovasi fasad rumah dengan sentuhan modern." },
  { id: 5, src: "/gedung-3.jpeg", alt: "Commercial Building", description: "Pembangunan ruko dan ruang komersial." },
  { id: 6, src: "https://images.unsplash.com/photo-1631048501851-4aa85ffc3be8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Bedroom Rework", description: "Desain kamar tidur utama yang elegan." },
  { id: 7, src: "https://images.unsplash.com/photo-1600508773950-d522f5bb7606?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Office Interior", description: "Desain interior kantor yang fungsional dan nyaman." },
  { id: 8, src: "/gedung-4.jpeg", alt: "Roofing Project", description: "Pemasangan atap dengan material berkualitas tinggi." },
];

const AboutSection = () => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  const handlePrev = () => {
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  const handleNext = () => {
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 container mx-auto px-6 flex items-center justify-center">
      <div className="grid md:grid-cols-2 gap-12 items-start w-full">
        {/* Left Column: Image Gallery */}
        <div>
          <div className="mb-6 rounded-lg overflow-hidden shadow-xl border border-[#333]">
            <div className="relative">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-[400px] object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <p className="text-white text-xl font-bold mb-1">{selectedImage.alt}</p>
                <p className="text-gray-300 text-sm">{selectedImage.description}</p>
              </div>
              {/* 10+ Tahun Pengalaman Konstruksi block */}
              <div className="absolute bottom-4 right-4 bg-black/80 p-4 rounded border-l-4 border-[#39FF14]">
                <p className="text-[#39FF14] font-bold text-2xl">10+ Tahun</p>
                <p className="text-white text-sm">Pengalaman Konstruksi</p>
              </div>
              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          {/* Thumbnail Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {images.map((img) => (
              <img
                key={img.id}
                src={img.src}
                alt={img.alt}
                className={`w-full h-16 object-cover rounded-md cursor-pointer border-2 ${
                  selectedImage.id === img.id ? 'border-[#39FF14]' : 'border-transparent'
                } hover:border-[#39FF14] transition-colors duration-200`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right Column: About Text and Bullet Points */}
        <div>
          <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-2">Tentang Kami</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Membangun Kepercayaan Sejak Fondasi Pertama</h3>
          <p className="text-gray-300 mb-6 leading-relaxed">
            CV Crewnuabie adalah perusahaan kontraktor yang bergerak di bidang konstruksi bangunan, interior, dan eksterior. Kami tidak hanya sekadar membangun, tetapi mewujudkan visi Anda menjadi realitas yang fungsional dan estetis.
          </p>
          <p className="text-gray-300 mb-8 leading-relaxed">
            Dengan tim yang berpengalaman dan dedikasi terhadap detail, kami memastikan setiap proyek diselesaikan dengan standar kualitas tertinggi, tepat waktu, dan transparan.
          </p>

          <div className="space-y-4">
            {[
              "Kualitas Material Terbaik (HPL Taco, Multiplek Meranti)",
              "Transparansi Biaya & RAP",
              "Jaminan Garansi Pemeliharaan",
              "Tim Profesional & Berpengalaman"
            ].map((point, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-[#39FF14]" size={20} />
                <span className="text-white font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Services Section
const ServicesSection = () => {
  const services = [
    {
      title: "Konstruksi Bangunan",
      desc: "Layanan bangun rumah tinggal, ruko, atau kantor dari nol. Kami menangani struktur beton, atap, hingga finishing lantai dengan perhitungan struktur yang aman.",
      icon: <Home size={40} />
    },
    {
      title: "Interior Custom",
      desc: "Spesialis pembuatan Kitchen Set, Wardrobe (Lemari Pakaian), Backdrop TV, Partisi Ruangan, dan Meja Kantor menggunakan bahan premium seperti Multiplek & HPL.",
      icon: <Layout size={40} />
    },
    {
      title: "Renovasi Total",
      desc: "Makeover ruangan lama menjadi baru. Layanan mencakup pengecatan ulang, penggantian keramik, perbaikan plafon, hingga penataan ulang tata letak ruang.",
      icon: <PaintBucket size={40} />
    },
    {
      title: "Eksterior & Landscape",
      desc: "Pembuatan pagar minimalis, kanopi (Alderon/Kaca), dan penataan taman untuk mempercantik tampilan luar hunian Anda.",
      icon: <MapPin size={40} />
    }
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-2">Layanan Kami</h2>
          <h3 className="text-4xl font-bold text-white">Solusi Lengkap Kebutuhan Hunian</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((srv, idx) => (
            <div key={idx} className="group bg-[#121212] p-8 rounded-xl border border-[#333] hover:border-[#39FF14] transition-all duration-300 hover:shadow-[0_0_15px_rgba(57,255,20,0.1)]">
              <div className="w-16 h-16 bg-[#1E1E1E] rounded-full flex items-center justify-center text-[#39FF14] mb-6 group-hover:bg-[#39FF14] group-hover:text-black transition-colors">
                {srv.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{srv.title}</h4>
              <p className="text-gray-400 leading-relaxed mb-6">{srv.desc}</p>
              <button className="flex items-center text-[#39FF14] font-semibold group-hover:gap-2 transition-all">
                Konsultasi Layanan Ini <ChevronRight size={16} className="ml-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 5. Portfolio Section
const PortfolioSection = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  // Updated image URLs with more reliable Unsplash links
  const projects = [
    { 
      id: 1, 
      title: "Kitchen Set Minimalis", 
      category: "Interior", 
      img: "/kitchen-indri.png", 
      loc: "Tada Sari" 
    },
    { 
      id: 2, 
      title: "Renovasi Facade Modern", 
      category: "Konstruksi", 
      img: "/facade-royal-hegarmanah.jpeg", 
      loc: "Cluster Royal Hegarmanah" 
    },
    { 
      id: 3, 
      title: "Living Room Mewah", 
      category: "Interior", 
      img: "/living-room-indri.png", 
      loc: "Ciamis" 
    },
    { 
      id: 4, 
      title: "Taman & Eksterior", 
      category: "Eksterior", 
      img: "/taman-casasabrina.jpeg", 
      loc: "Cluster Casa Sabrina" 
    },
    { 
      id: 5, 
      title: "Kitchen Set Minimalis", 
      category: "Interior", 
      img: "/kitchenset.png", 
      loc: "Bandung" 
    },
    { 
      id: 6, 
      title: "Waffle Cone", 
      category: "Konstruksi", 
      img: "/waffle-cone.png", 
      loc: "PVJ Bandung" 
    },
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-28 pb-20 container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-2">Galeri Proyek</h2>
        <h3 className="text-4xl font-bold text-white mb-8">Hasil Karya & Dedikasi Kami</h3>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4">
          {['All', 'Interior', 'Konstruksi', 'Eksterior'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                filter === cat 
                  ? 'bg-[#39FF14] text-black border-[#39FF14] font-bold' 
                  : 'bg-transparent text-gray-400 border-gray-600 hover:border-[#39FF14] hover:text-[#39FF14]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="group relative overflow-hidden rounded-xl cursor-pointer"
            onClick={() => setSelectedImage(project)}
          >
            <img 
              src={project.img} 
              alt={project.title} 
              className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {e.target.src = 'https://via.placeholder.com/800x600?text=Image+Unavailable'}}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-[#39FF14] text-xs font-bold uppercase mb-1">{project.category}</span>
              <h4 className="text-white text-xl font-bold">{project.title}</h4>
              <p className="text-gray-300 text-sm flex items-center gap-1"><MapPin size={12}/> {project.loc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4">
          <button 
            className="absolute top-6 right-6 text-white hover:text-[#39FF14]"
            onClick={() => setSelectedImage(null)}
          >
            <XCircle size={40} />
          </button>
          <div className="max-w-4xl w-full">
            <img src={selectedImage.img} alt={selectedImage.title} className="w-full max-h-[80vh] object-contain rounded-lg border border-[#333]" />
            <div className="mt-4 text-center">
              <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
              <p className="text-[#39FF14]">{selectedImage.category} - {selectedImage.loc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 6. Contact Section
const ContactSection = () => {
  const form = useRef();
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const sendWhatsAppMessage = (e) => {
    e.preventDefault();

    setMessage('Mengarahkan ke WhatsApp...');
    setIsSuccess(false);

    const formData = new FormData(form.current);
    const userName = formData.get('user_name');
    const userPhone = formData.get('user_phone');
    const userEmail = formData.get('user_email');
    const serviceType = formData.get('service_type');
    const userMessage = formData.get('message');

    const whatsappNumber = "6285222875675"; // Ganti dengan nomor WhatsApp Anda (tanpa tanda +, spasi, atau strip)

    const fullMessage = `Halo CV. CREWNUABIE,\n\nSaya *${userName}* ingin konsultasi tentang proyek.\n\n*Detail Kontak:*
Telepon/WhatsApp: ${userPhone}
Email: ${userEmail}\n\n*Jenis Layanan yang diminati:* ${serviceType}\n\n*Pesan/Rencana Proyek:*
${userMessage}\n\nMohon tanggapannya. Terima kasih.`;

    const encodedMessage = encodeURIComponent(fullMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setMessage('Pesan Anda sudah siap di WhatsApp. Silakan klik KIRIM di WhatsApp.');
    setIsSuccess(true);
    form.current.reset(); // Clear form after successful submission
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-[#39FF14] text-sm font-bold uppercase tracking-widest mb-2">Hubungi Kami</h2>
            <h3 className="text-4xl font-bold text-white mb-6">Siap Mewujudkan Ruang Impian Anda?</h3>
            <p className="text-gray-300 mb-10">Konsultasikan kebutuhan renovasi atau pembangunan Anda sekarang. Tim kami siap memberikan estimasi biaya dan survei lokasi.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#121212] p-3 rounded text-[#39FF14] border border-[#333]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Workshop & Kantor</h4>
                  <p className="text-gray-400">Jl. Cirebon 1 No. 184, Perum Kotabaru, Kec.Cibeureum, Kota Tasikmalaya.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#121212] p-3 rounded text-[#39FF14] border border-[#333]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Telepon / WhatsApp</h4>
                  <p className="text-gray-400">+62 852-2287-5675</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#121212] p-3 rounded text-[#39FF14] border border-[#333]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Email</h4>
                  <p className="text-gray-400">sukarnayayat69@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h4 className="text-white font-bold mb-4">Ikuti Kami</h4>
              <div className="flex gap-4">
                <button className="p-3 bg-[#121212] rounded-full text-white hover:text-[#39FF14] border border-[#333] hover:border-[#39FF14] transition-all">
                  <Instagram size={24} />
                </button>
                {/* Add more social icons here */}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#121212] p-8 rounded-xl border border-[#333] shadow-2xl">
            <form ref={form} onSubmit={sendWhatsAppMessage} className="space-y-6">
              <div>
                <label htmlFor="user_name" className="block text-gray-400 mb-2 text-sm">Nama Lengkap</label>
                <input type="text" id="user_name" name="user_name" required className="w-full bg-[#1E1E1E] border border-[#333] rounded p-4 text-white focus:outline-none focus:border-[#39FF14] transition-colors" placeholder="contoh: Nandhitta Aemy" />
              </div>
              <div>
                <label htmlFor="user_phone" className="block text-gray-400 mb-2 text-sm">Nomor WhatsApp</label>
                <input type="tel" id="user_phone" name="user_phone" required className="w-full bg-[#1E1E1E] border border-[#333] rounded p-4 text-white focus:outline-none focus:border-[#39FF14] transition-colors" placeholder="contoh: 081234567890" />
              </div>
              <div>
                <label htmlFor="user_email" className="block text-gray-400 mb-2 text-sm">Email</label>
                <input type="email" id="user_email" name="user_email" required className="w-full bg-[#1E1E1E] border border-[#333] rounded p-4 text-white focus:outline-none focus:border-[#39FF14] transition-colors" placeholder="contoh: budisusanto@gmail.com" />
              </div>
              <div>
                <label htmlFor="service_type" className="block text-gray-400 mb-2 text-sm">Jenis Layanan</label>
                <select id="service_type" name="service_type" className="w-full bg-[#1E1E1E] border border-[#333] rounded p-4 text-white focus:outline-none focus:border-[#39FF14] transition-colors">
                  <option>Bangun Rumah Baru</option>
                  <option>Renovasi Rumah</option>
                  <option>Interior (Kitchen Set/Lemari)</option>
                  <option>Eksterior (Kanopi/Pagar)</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-400 mb-2 text-sm">Pesan / Rencana Proyek</label>
                <textarea id="message" name="message" rows="4" required className="w-full bg-[#1E1E1E] border border-[#333] rounded p-4 text-white focus:outline-none focus:border-[#39FF14] transition-colors h-32" placeholder="Ceritakan detail rencana Anda..."></textarea>
              </div>
              <button type="submit" className="w-full bg-[#39FF14] hover:bg-[#32cc12] text-black font-bold py-4 rounded transition-all shadow-[0_0_15px_rgba(57,255,20,0.3)]">
                Kirim Pesan
              </button>
              {message && (
                <div className={`mt-4 p-3 rounded-md text-sm ${isSuccess ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'}`}>
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. Footer
const Footer = () => (
  <footer className="bg-black border-t border-[#333] py-12 text-center md:text-left">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <div className="text-2xl font-bold tracking-tighter text-white mb-2">
            CREW<span className="text-[#39FF14]">NUABIE</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 CV. Crewnuabie. All rights reserved.</p>
        </div>
        <div className="flex space-x-6 text-gray-400 text-sm">
          <a href="#" className="hover:text-[#39FF14]">Privacy Policy</a>
          <a href="#" className="hover:text-[#39FF14]">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// 8. Floating WhatsApp
const WhatsAppFloat = () => (
  <a 
    href="https://wa.me/6285222875675" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] z-40 hover:scale-110 transition-transform flex items-center gap-2 group"
  >
    <MessageCircle size={28} fill="white" className="text-white" />
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-black">
      Chat Kami
    </span>
  </a>
);

// --- Main App Component ---

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  // Simple automated scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomeSection setCurrentPage={setCurrentPage} />;
      case 'about': return <AboutSection />;
      case 'services': return <ServicesSection />;
      case 'portfolio': return <PortfolioSection />;
      case 'contact': return <ContactSection />;
      default: return <HomeSection setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-[#121212] min-h-screen text-gray-200 font-sans selection:bg-[#39FF14] selection:text-black">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Dynamic Content */}
      <main className="fade-in">
        {renderPage()}
      </main>

      {/* Persistent Elements */}
      {currentPage !== 'home' && <Footer />}
      <WhatsAppFloat />
      
      {/* Global Utility Styles for this component only */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Open+Sans:wght@300;400;600&display=swap');
        
        body { font-family: 'Open Sans', sans-serif; }
        h1, h2, h3, h4, button, .font-display { font-family: 'Montserrat', sans-serif; }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { bg: #121212; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: #39FF14; }
      `}</style>
    </div>
  );
};

export default App;
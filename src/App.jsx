import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Star,
  X,
  Check,
  ShieldCheck,
  Zap,
  ChevronRight,
  Truck,
  PlayCircle,
  Award,
  ArrowRight,
  Lock,
} from "lucide-react";
import { products } from "./data";

// --- COMPONENT: Rich Description Renderer ---
const DescriptionRenderer = ({ content }) => {
  if (!content) return null;
  return (
    <div className="space-y-4">
      {content.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={index}
              className="text-gray-600 text-[14px] leading-relaxed whitespace-pre-line text-justify"
            >
              {block.text}
            </p>
          );
        } else if (block.type === "image") {
          return (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-sm my-4 border border-gray-100"
            >
              <img
                src={block.url}
                alt="Detail"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          );
        }
        return null;
      })}
    </div>
  );
};

// --- COMPONENT: Modal (Product Detail) ---
const ProductModal = ({ product, onClose }) => {
  const [showVideo, setShowVideo] = useState(product.videoId ? true : false);
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300);
  };

  const renderVideoPlayer = () => {
    const isDirectFile =
      product.videoId.includes("http") || product.videoId.includes(".mp4");
    if (isDirectFile) {
      return (
        <video
          src={product.videoId}
          className="w-full h-full rounded-2xl object-contain bg-black"
          controls
          autoPlay
          muted
          loop
          playsInline
        >
          Browser Anda tidak mendukung tag video.
        </video>
      );
    } else {
      return (
        <iframe
          className="w-full h-full rounded-2xl"
          src={`https://www.youtube.com/embed/${product.videoId}?autoplay=1&mute=1&controls=1&rel=0`}
          title="Review"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      );
    }
  };

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center">
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleClose}
      />

      <div
        className={`
          relative bg-white w-full sm:max-w-4xl h-[92vh] sm:h-[85vh]
          rounded-t-[2rem] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden
          transition-transform duration-300 cubic-bezier(0.32, 0.72, 0, 1)
          ${
            isClosing
              ? "translate-y-full sm:scale-95 sm:opacity-0"
              : "translate-y-0 sm:scale-100 sm:opacity-100"
          }
        `}
      >
        <div className="absolute top-0 left-0 right-0 h-8 flex justify-center pt-3 z-20 sm:hidden pointer-events-none">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full opacity-50"></div>
        </div>

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-30 p-2 bg-white/80 backdrop-blur rounded-full text-gray-500 hover:bg-gray-100 border border-gray-200 shadow-sm transition-all active:scale-90"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto pb-safe">
          <div className="flex flex-col md:flex-row">
            {/* Kiri: Media */}
            <div className="w-full md:w-1/2 bg-gray-50 p-6 pt-12 md:pt-8 flex flex-col">
              <div className="aspect-square w-full bg-white rounded-2xl flex items-center justify-center mb-4 p-1 shadow-sm border border-gray-100 relative overflow-hidden">
                {showVideo && product.videoId ? (
                  renderVideoPlayer()
                ) : (
                  <>
                    <img
                      src={activeImage}
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply p-4"
                    />
                    <span className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg animate-pulse">
                      Promo Terbatas
                    </span>
                  </>
                )}
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-1">
                {product.videoId && (
                  <button
                    onClick={() => setShowVideo(true)}
                    className={`w-16 h-16 flex-shrink-0 rounded-xl border-2 bg-gray-900 flex items-center justify-center transition-all ${
                      showVideo
                        ? "border-purple-600 ring-2 ring-purple-100"
                        : "border-transparent"
                    }`}
                  >
                    <PlayCircle className="w-8 h-8 text-white" />
                  </button>
                )}
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImage(img);
                      setShowVideo(false);
                    }}
                    className={`w-16 h-16 flex-shrink-0 rounded-xl border-2 bg-white p-1 transition-all ${
                      activeImage === img && !showVideo
                        ? "border-purple-600"
                        : "border-transparent opacity-60"
                    }`}
                  >
                    <img
                      src={img}
                      alt="thumb"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Kanan: Info */}
            <div className="w-full md:w-1/2 px-6 py-8 pb-32 md:pb-8 bg-white">
              <div className="mb-6">
                <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-bold tracking-widest uppercase rounded mb-3">
                  {product.badge}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-2">
                  {product.name}
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-sm">
                      {product.rating || "New"}
                    </span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span className="text-sm text-gray-500">
                    {product.sold} Terjual
                  </span>
                </div>

                {/* INFO PROMO BOX */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-100 rounded-xl p-4 mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-orange-600 font-bold uppercase mb-1 flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-orange-600" /> Flash Sale
                      Shopee
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      Stok & Diskon Tersedia
                    </p>
                  </div>
                  <button className="bg-white text-orange-600 px-4 py-2 rounded-lg text-xs font-bold shadow-sm border border-orange-200">
                    Cek Diskon
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-8">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs font-medium text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100"
                    >
                      <Check className="w-3.5 h-3.5 text-green-500" /> {spec}
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                    Detail Produk
                  </h3>
                  <DescriptionRenderer content={product.descriptionContent} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- NEW STRATEGIC CTA (SHOPEE STYLE) --- */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 pb-safe z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <div className="max-w-4xl mx-auto flex gap-4 items-center">
            <div className="hidden sm:block">
              <span className="text-xs text-gray-400 block mb-1">
                Jaminan Original
              </span>
              <span className="text-lg font-bold text-gray-900 flex items-center gap-1">
                <ShieldCheck className="w-5 h-5 text-green-500" /> Shopee
                Garansi
              </span>
            </div>

            <div className="flex-1">
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#EE4D2D] to-[#FF7337] text-white py-4 rounded-xl font-bold text-sm sm:text-base text-center hover:shadow-lg hover:shadow-orange-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md animate-pulse"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                Beli Aman via Shopee
              </a>
              <p className="text-[10px] text-center text-gray-400 mt-2 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Transaksi dilindungi Garansi Shopee
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN PAGE ---
export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- NEW: STATE UNTUK SCROLL ---
  const [isScrolled, setIsScrolled] = useState(false);

  // Mengambil Video URL dari produk Dyson V8 untuk Background Hero
  const heroVideo = products.find((p) => p.id === 3)?.videoId || "";

  // --- NEW: USE EFFECT UNTUK DETEKSI SCROLL ---
  useEffect(() => {
    const handleScroll = () => {
      // Jika scroll lebih dari 50px, ubah state jadi true
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener saat component di-unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "unset";
  }, [selectedProduct]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-900 pb-10">
      {/* --- NAVBAR: ADAPTIF SCROLL --- 
          Logika: 
          - Jika isScrolled = true -> Background Putih, Text Hitam, Shadow, Padding Mengecil
          - Jika isScrolled = false -> Background Transparan, Text Putih, Padding Besar
      */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-gray-200 py-3 shadow-sm"
            : "bg-transparent border-b border-white/10 py-5"
        }`}
      >
        <div className="max-w-xl md:max-w-5xl mx-auto px-5 flex items-center justify-between">
          <div
            className={`text-lg font-bold tracking-tighter flex items-center gap-1.5 transition-colors duration-300 ${
              isScrolled ? "text-gray-900" : "text-white drop-shadow-md"
            }`}
          >
            DYSON
            <span
              className={`font-light transition-opacity ${
                isScrolled
                  ? "text-purple-600 opacity-100"
                  : "text-white opacity-80"
              }`}
            >
              
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur transition-all duration-300 border ${
                isScrolled
                  ? "bg-purple-50 text-purple-700 border-purple-200"
                  : "bg-white/20 text-white border-white/20"
              }`}
            >
              Official Partner
            </span>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION: VIDEO BACKGROUND --- */}
      <header className="relative h-[550px] sm:h-[650px] w-full overflow-hidden rounded-b-[2.5rem] shadow-2xl mb-12 bg-black">
        {/* Video Background Layer */}
        <div className="absolute inset-0 w-full h-full">
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60"
          />
          {/* Gradient Overlay agar teks terbaca */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 px-6 max-w-5xl mx-auto text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-600/90 backdrop-blur text-white text-[10px] font-bold tracking-widest uppercase mb-6 w-fit mx-auto sm:mx-0 shadow-lg shadow-purple-900/50">
            <Award className="w-3 h-3" /> Dyson Technology
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight drop-shadow-lg">
            Bersihkan Rumah <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Tanpa Kompromi.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-gray-200 mb-8 leading-relaxed max-w-lg mx-auto sm:mx-0 drop-shadow-md">
            Rasakan daya hisap Dyson yang legendaris. Tanpa kabel. Tanpa repot.
            Investasi terbaik untuk kesehatan keluarga Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="#katalog"
              className="bg-white text-gray-900 px-8 py-3.5 rounded-full font-bold text-sm shadow-xl hover:bg-gray-100 transition-all active:scale-95 w-full sm:w-auto"
            >
              Lihat Katalog Produk
            </a>
            <div className="flex gap-4 text-xs font-medium text-gray-300">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-green-400" /> Garansi Resmi
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-4 h-4 text-blue-400" /> Gratis Ongkir
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Product List */}
      <section
        id="katalog"
        className="max-w-md md:max-w-5xl mx-auto px-5 mb-24"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-gray-900">Pilihan Produk</h3>
          <span className="text-xs font-medium text-gray-500">
            Updated: Hari Ini
          </span>
        </div>

        <div className="space-y-6 md:grid md:grid-cols-3 md:gap-6 md:space-y-0">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] md:aspect-square bg-[#F4F5F7] rounded-[1.5rem] mb-4 flex items-center justify-center overflow-hidden">
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-gray-800 shadow-sm z-10">
                  {product.badge}
                </span>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="w-3/4 h-3/4 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                />

                {/* Floating Button Icon */}
                <div className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Info Container */}
              <div className="px-2 pb-2">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1 group-hover:text-purple-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
                    {product.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-dashed border-gray-100">
                  <div>
                    <span className="text-[10px] text-orange-500 block font-bold mb-0.5">
                      Penawaran Terbatas
                    </span>
                    <span className="text-sm font-bold text-gray-900 flex items-center gap-1">
                      Cek Promo <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-gray-900 text-white text-[10px] font-bold">
                    Lihat
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Trust */}
      <footer className="text-center pb-12 pt-4 px-6">
        <div className="flex justify-center gap-6 mb-8 opacity-50 grayscale">
          {/* Placeholder Icon Bank/Shopee */}
          <div className="h-6 w-12 bg-gray-300 rounded"></div>
          <div className="h-6 w-12 bg-gray-300 rounded"></div>
          <div className="h-6 w-12 bg-gray-300 rounded"></div>
        </div>
        
        <p className="text-[10px] text-gray-300">
          Transaksi diproses aman melalui Shopee Official Store
        </p>
      </footer>

      {/* MODAL RENDERER */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

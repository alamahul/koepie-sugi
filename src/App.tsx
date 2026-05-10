/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  Coffee,
  MapPin,
  Clock,
  Star,
  Instagram,
  Facebook,
  Mountain,
  Utensils,
  Phone,
  Menu as MenuIcon,
  X,
  Moon,
  Sun,
  ChevronRight,
  MessageCircle,
  Leaf
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Images from user
const HERO_IMAGE = 'https://images.unsplash.com/photo-1558473399-6773c890474c?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const COFFEE_HEART = 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800';
const MENU_PROMO = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800';
const KEDAI_BAKSO = 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800';
const BERI_KOPI = 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800';

const GALLERY_IMAGES = [
  HERO_IMAGE,
  COFFEE_HEART,
  MENU_PROMO,
  KEDAI_BAKSO,
  BERI_KOPI,
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1559925373-2f86428ce9d8?auto=format&fit=crop&q=80&w=800',
];

const MENU_ITEMS = [
  { name: 'Kopi Susu Gula Aren', price: '22k', category: 'Coffee', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400' },
  { name: 'Cappuccino', price: '25k', category: 'Coffee', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Matcha Latte', price: '28k', category: 'Non-Coffee', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400' },
  { name: 'French Fries', price: '18k', category: 'Snack', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Mie Pedas', price: '20k', category: 'Main Course', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400' },
];

const REVIEWS = [
  { name: 'Bayu Nurs', comment: 'Bagus tempatnya, cocok buat nongkrong sambil ngopi.', rating: 5 },
  { name: 'ay', comment: 'Makanannya enak, harganya affordable, viewnya bagus.', rating: 4 },
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-3 glass shadow-lg dark:bg-zinc-950/80' : 'py-6 bg-transparent'
          }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tight text-coffee-dark dark:text-cream flex items-center gap-2"
          >
            <Coffee className="w-8 h-8 text-coffee-medium" />
            <span>Koepisugi</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            {['Home', 'About', 'Menu', 'Gallery', 'Location'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-coffee-light dark:hover:text-nature-pale transition-colors"
                id={`nav-${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-coffee-dark/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle dark mode"
              id="dark-mode-toggle"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            id="mobile-menu-btn"
          >
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass dark:bg-zinc-900 border-t border-white/10 overflow-hidden"
              id="mobile-menu"
            >
              <div className="flex flex-col p-6 gap-4">
                {['Home', 'About', 'Menu', 'Gallery', 'Location'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <button
                  onClick={toggleDarkMode}
                  className="flex items-center gap-2 text-lg font-medium"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Cafe View"
            className="w-full h-full object-cover brightness-[0.7] dark:brightness-50 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cream dark:to-zinc-950"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1 mb-4 rounded-full bg-nature-green text-white text-sm font-semibold tracking-wider uppercase">
              Coffee & Nature
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
              Koepi<span className="text-nature-pale/80">sugi</span>
            </h1>
            <p className="text-xl md:text-2xl text-cream/90 mb-10 leading-relaxed font-light">
              Tempat nongkrong nyaman dengan kopi hangat dan suasana alam Garut yang menenangkan jiwa.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#menu"
                className="px-8 py-4 bg-coffee-medium hover:bg-coffee-dark text-white rounded-2xl font-semibold transition-all shadow-xl hover:-translate-y-1"
                id="hero-menu-btn"
              >
                Lihat Menu
              </a>
              <a
                href="#location"
                className="px-8 py-4 glass text-white hover:bg-white/20 rounded-2xl font-semibold transition-all shadow-xl hover:-translate-y-1"
                id="hero-reserve-btn"
              >
                Reservasi
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white dark:bg-zinc-900 transition-colors">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img
                src={COFFEE_HEART}
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Koepisugi Latte Art"
              />
              <div className="absolute inset-0 bg-nature-green/10"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-coffee-dark dark:text-cream tracking-tight">
                  Tentang Kami
                </h2>
                <div className="w-20 h-1.5 bg-nature-green rounded-full"></div>
              </div>
              <p className="text-lg text-coffee-medium dark:text-zinc-400 leading-relaxed">
                Koepisugi lahir dari kecintaan kami terhadap kopi dan alam tanah Pasundan. Kami percaya bahwa secangkir kopi terbaik dinikmati di tengah hembusan angin sejuk pegunungan.
              </p>
              <p className="text-lg text-coffee-medium dark:text-zinc-400 leading-relaxed">
                Cocok untuk nongkrong santai, diskusi kreatif, atau sekadar mencari ketenangan. Di sini, setiap sudut dirancang untuk kenyamanan maksimal Anda.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-nature-pale flex items-center justify-center text-nature-green group-hover:bg-nature-green group-hover:text-white transition-colors duration-300">
                    <Mountain className="w-6 h-6" />
                  </div>
                  <span className="font-semibold dark:text-cream">Mountain View</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-nature-pale flex items-center justify-center text-nature-green group-hover:bg-nature-green group-hover:text-white transition-colors duration-300">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <span className="font-semibold dark:text-cream">Eco Friendly</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-nature-pale flex items-center justify-center text-nature-green group-hover:bg-nature-green group-hover:text-white transition-colors duration-300">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <span className="font-semibold dark:text-cream">Premium Beans</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-nature-pale flex items-center justify-center text-nature-green group-hover:bg-nature-green group-hover:text-white transition-colors duration-300">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <span className="font-semibold dark:text-cream">Best Snacks</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-cream/50 dark:bg-zinc-950/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-coffee-dark dark:text-cream">Menu Favorit</h2>
            <p className="text-coffee-medium dark:text-zinc-400">Pilihan spesial untuk teman nongkrong Anda</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {MENU_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-zinc-900 rounded-3xl p-4 shadow-xl hover:shadow-2xl transition-all group cursor-pointer border border-transparent hover:border-nature-green"
              >
                <div className="relative h-48 mb-4 overflow-hidden rounded-2xl">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.name} />
                  <div className="absolute top-2 right-2 px-3 py-1 glass rounded-full text-xs font-bold shadow-sm">
                    {item.category}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-coffee-dark dark:text-cream mb-1">{item.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold text-nature-green">{item.price}</span>
                  <button className="p-2 bg-coffee-dark text-white rounded-xl hover:bg-nature-green transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-coffee-dark text-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-nature-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-nature-green/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-6 text-center">
          <MessageCircle className="w-12 h-12 mx-auto mb-8 text-nature-pale opacity-50" />
          <div className="max-w-2xl mx-auto min-h-[200px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <p className="text-2xl md:text-3xl font-medium italic">"{REVIEWS[currentReview].comment}"</p>
                <div className="space-y-2">
                  <h4 className="font-bold text-xl text-nature-pale">— {REVIEWS[currentReview].name}</h4>
                  <div className="flex justify-center gap-1 text-yellow-400">
                    {[...Array(REVIEWS[currentReview].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-4 mt-12">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentReview(i)}
                className={`w-3 h-3 rounded-full transition-all ${i === currentReview ? 'bg-nature-pale w-8' : 'bg-nature-pale/30 hover:bg-nature-pale/50'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-white dark:bg-zinc-900 transition-colors">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-coffee-dark dark:text-cream">Gallery</h2>
            <p className="text-coffee-medium dark:text-zinc-400">Sudut aesthetic di Koepisugi Garut</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px]">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                  }`}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={`Gallery ${i}`}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-bold text-lg">Koepisugi Vibes</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-24 bg-cream/30 dark:bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-coffee-dark dark:text-cream tracking-tight">Kunjungi Kami</h2>
                <p className="text-coffee-medium dark:text-zinc-400">Rasakan langsung suasana alam Garut bersama kami.</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-nature-pale dark:bg-nature-green/20 flex items-center justify-center text-nature-green flex-shrink-0">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 dark:text-cream">Alamat</h4>
                    <p className="text-coffee-medium dark:text-zinc-400 leading-relaxed">
                      Jl. Ki Hajar Dewantara No.17, Cibunar, Kec. Cibatu, Kab. Garut, Jawa Barat 44185
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-nature-pale dark:bg-nature-green/20 flex items-center justify-center text-nature-green flex-shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 dark:text-cream">Jam Operasional</h4>
                    <p className="text-coffee-medium dark:text-zinc-400">Setiap Hari: 08.00 — 22.00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-nature-pale dark:bg-nature-green/20 flex items-center justify-center text-nature-green flex-shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 dark:text-cream">Hubungi Kami</h4>
                    <p className="text-coffee-medium dark:text-zinc-400">0821-8122-1416</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button className="w-12 h-12 flex items-center justify-center rounded-2xl glass text-coffee-dark dark:text-cream hover:bg-nature-green hover:text-white transition-all shadow-md">
                  <Instagram className="w-6 h-6" />
                </button>
                <button className="w-12 h-12 flex items-center justify-center rounded-2xl glass text-coffee-dark dark:text-cream hover:bg-nature-green hover:text-white transition-all shadow-md">
                  <Facebook className="w-6 h-6" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[500px] w-full rounded-[40px] overflow-hidden shadow-2xl border-8 border-white/50 dark:border-zinc-800/50"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.0!2d107.9!3d-7.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMDYnMDAuMCJTIDEwN8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sid!4v1715337000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="google-maps-embed"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-coffee-light/10 dark:border-white/5 transition-colors">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Coffee className="w-8 h-8 text-nature-green" />
              <span className="text-2xl font-bold text-coffee-dark dark:text-cream">Koepisugi</span>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-coffee-medium dark:text-zinc-400">
              <a href="#about" className="hover:text-nature-green transition-colors">About</a>
              <a href="#menu" className="hover:text-nature-green transition-colors">Menu</a>
              <a href="#gallery" className="hover:text-nature-green transition-colors">Gallery</a>
              <a href="#location" className="hover:text-nature-green transition-colors">Contact</a>
            </div>

            <p className="text-sm text-coffee-light dark:text-zinc-500">
              © {new Date().getFullYear()} Koepisugi Cafe. Garut, West Java.
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to top fab - Optional logic could go here */}
    </div>
  );
}

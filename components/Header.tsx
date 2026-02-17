'use client'
import { useState, useEffect } from 'react'
import { 
    ShoppingBasket, Menu, X, Home, Info, Heart,
    MapPin, Phone, Apple, Leaf, Droplets, Croissant, ArrowLeft, Star, Download
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useFavoriteStore } from '@/store/useFavoriteStore'

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const router = useRouter()
    
    const favorites = useFavoriteStore((state) => state.favorites)
    
    // PWA stats
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
    const [showInstallBanner, setShowInstallBanner] = useState(false)

    useEffect(() => {
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            if (!isStandalone) {
                const timer = setTimeout(() => setShowInstallBanner(true), 3000);
                return () => clearTimeout(timer);
            }
        });
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') setShowInstallBanner(false);
        setDeferredPrompt(null);
    };

    return (
        <>
            {/* --- 1. PWA INSTALL BANNER --- */}
            <AnimatePresence>
                {showInstallBanner && (
                    <motion.div 
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className="fixed top-0 left-0 right-0 z-[200] p-4 max-w-xl mx-auto"
                    >
                        <div className="bg-slate-900/95 text-white p-4 rounded-[2rem] shadow-2xl flex items-center justify-between border border-white/10 backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-400 p-2.5 rounded-2xl text-slate-900 shadow-lg shadow-yellow-400/20">
                                    <ShoppingBasket size={20} />
                                </div>
                                <div>
                                    <p className="text-[11px] font-black text-yellow-400 uppercase tracking-wider">Установить Limon Shop</p>
                                    <p className="text-[9px] text-slate-300 font-medium">Для быстрого заказа с экрана</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button 
                                    onClick={handleInstallClick}
                                    className="bg-white text-slate-900 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tighter active:scale-90 transition-all shadow-lg"
                                >
                                    Установить
                                </button>
                                <button onClick={() => setShowInstallBanner(false)} className="p-2 text-slate-400 active:scale-75 transition-transform">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- 2. HEADER --- */}
            <header className="sticky top-0 z-[100] bg-white/90 backdrop-blur-md border-b border-slate-100 h-20 w-full">
                <div className="max-w-xl mx-auto px-5 h-full flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
                        <div className="bg-yellow-400 p-2.5 rounded-[1.2rem] shadow-lg shadow-yellow-200">
                            <ShoppingBasket size={22} className="text-slate-900" />
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-xl font-black text-slate-900 tracking-tighter leading-none uppercase italic">ЛИМОН</span>
                            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1">Магазин</span>
                        </div>
                    </Link>
                    
                    <div className="flex items-center gap-1">
                        <Link href="/favorites" className="relative p-3 text-slate-400 hover:text-red-500 transition-all active:scale-75">
                            <Heart 
                                size={24} 
                                className={favorites.length > 0 ? "text-red-500" : ""} 
                                fill={favorites.length > 0 ? "currentColor" : "none"} 
                            />
                            {favorites.length > 0 && (
                                <motion.span 
                                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                                    className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                                >
                                    {favorites.length}
                                </motion.span>
                            )}
                        </Link>

                        <button 
                            onClick={() => setIsOpen(true)} 
                            className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-200 active:scale-90 transition-all ml-1"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </header>

            {/* --- 3. ГАМБУРГЕР МЕНЮ --- */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[99999] h-[90vh] w-full overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute right-0 top-0 h-full w-[85%] bg-white shadow-2xl flex flex-col rounded-l-[2.5rem] overflow-hidden"
                        >
                            <div className="p-8 bg-gradient-to-br from-yellow-400 to-yellow-500 relative shrink-0">
                                <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 text-slate-900 rounded-xl transition-colors"><X size={24} /></button>
                                <div className="bg-white/20 w-fit p-3 rounded-2xl mb-4"><Star className="text-white" fill="white" size={20} /></div>
                                <h2 className="text-2xl font-black text-slate-900 uppercase italic leading-none">Limon<span className="text-white">.Shop</span></h2>
                                <p className="text-[10px] font-bold text-yellow-900/60 uppercase tracking-widest mt-2">Свежесть в каждом заказе</p>
                            </div>

                            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4 bg-white">
                                <nav className="space-y-3">
                                    {[
                                        { icon: <Home size={20} />, label: 'Главная страница', href: '/', color: 'text-yellow-500' },
                                        { icon: <Heart size={20} />, label: 'Избранное', href: '/favorites', color: 'text-red-500' },
                                        { icon: <Info size={20} />, label: 'О магазине', href: '/about', color: 'text-green-500' },
                                        { icon: <MapPin size={20} />, label: 'Зона доставки', href: '/map', color: 'text-blue-500' }
                                    ].map((item, i) => (
                                        <Link key={i} href={item.href} onClick={() => setIsOpen(false)} className="flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 rounded-[1.8rem] transition-all group active:scale-95">
                                            <span className={`${item.color} group-hover:scale-110 transition-transform`}>{item.icon}</span>
                                            <span className="font-black text-slate-800 italic text-sm">{item.label}</span>
                                        </Link>
                                    ))}
                                </nav>

                                {showInstallBanner && (
                                    <button 
                                        onClick={() => { handleInstallClick(); setIsOpen(false); }}
                                        className="w-full flex items-center justify-center gap-3 p-5 bg-yellow-400 rounded-[1.8rem] text-slate-900 active:scale-95 transition-all shadow-lg shadow-yellow-100 mt-4"
                                    >
                                        <Download size={20} strokeWidth={3} />
                                        <span className="font-black text-[11px] uppercase tracking-wider">Установить приложение</span>
                                    </button>
                                )}
                            </div>

                            <div className="p-6 bg-slate-50 border-t border-slate-100 shrink-0 pb-10">
                                <a href="tel:+996557559491" className="flex items-center justify-between bg-slate-900 text-white p-5 rounded-[2.2rem] shadow-xl active:scale-95 transition-transform">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-yellow-400 p-2 rounded-xl text-slate-900"><Phone size={18} fill="currentColor" /></div>
                                        <span className="font-black text-sm italic tracking-tighter">+996 557 559 491</span>
                                    </div>
                                    <ArrowLeft size={18} className="rotate-180 opacity-30" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
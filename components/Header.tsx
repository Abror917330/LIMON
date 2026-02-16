'use client'
import { useState } from 'react'
import { ShoppingBasket, Search, Menu, X, Home, Info, MapPin, Phone, Apple, Leaf, Droplets, Croissant, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const menuCats = [
    { name: 'Фрукты', slug: 'фрукты', icon: <Apple size={18} /> },
    { name: 'Овощи', slug: 'овощи', icon: <Leaf size={18} /> },
    { name: 'Напитки', slug: 'напитки', icon: <Droplets size={18} /> },
    { name: 'Хлеб', slug: 'хлеб', icon: <Croissant size={18} /> },
]

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false) // Qidiruv holati
    const [searchQuery, setSearchQuery] = useState('')

    return (
        <header className="sticky top-0 z-50 bg-white border-b-2 border-yellow-400 shadow-md h-20">
            <div className="max-w-xl mx-auto px-4 h-full relative flex items-center justify-between">

                <AnimatePresence mode="wait">
                    {!isSearchOpen ? (
                        /* ODDIY LOGO VA MENU QISMI */
                        <motion.div
                            key="logo-part"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="flex items-center justify-between w-full"
                        >
                            <Link href="/" className="flex items-center gap-2">
                                <div className="bg-yellow-400 p-2 rounded-xl shadow-sm">
                                    <ShoppingBasket size={24} className="text-slate-900" />
                                </div>
                                <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase italic">
                                    LIMON<span className="text-green-600">.SHOP</span>
                                </span>
                            </Link>

                            <div className="flex items-center gap-2">
                                <Link
                                    href="/search"
                                    className="p-3 bg-yellow-50 text-yellow-600 rounded-2xl hover:bg-yellow-400 hover:text-yellow-900 transition-all active:scale-90"
                                >
                                    <Search size={22} strokeWidth={3} />
                                </Link>
                                <button
                                    onClick={() => setIsOpen(true)}
                                    className="p-2 bg-slate-900 text-white rounded-xl shadow-lg"
                                >
                                    <Menu size={24} />
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        /* QIDIRUV INPUTI OCHILGANDA */
                        <motion.div
                            key="search-part"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex items-center gap-3 w-full"
                        >
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="p-2 text-slate-400 hover:text-slate-900"
                            >
                                <ArrowLeft size={24} />
                            </button>
                            <div className="relative flex-1">
                                <input
                                    autoFocus
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Что ищем сегодня?"
                                    className="w-full bg-slate-100 border-none rounded-2xl py-3 px-5 text-base font-bold text-slate-900 focus:ring-2 focus:ring-yellow-400 outline-none"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Hamburger Menu Side Bar */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[140]"
                        />

                        <motion.div
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-screen w-[85%] bg-white z-[150] shadow-2xl flex flex-col rounded-l-[2.5rem] overflow-hidden"
                        >
                            {/* Menyu Tepasi - Brending */}
                            <div className="p-8 bg-yellow-400">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-white p-3 rounded-2xl shadow-xl shadow-yellow-600/20">
                                        <ShoppingBasket size={28} className="text-yellow-500" />
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 bg-slate-900 text-white rounded-xl active:scale-90"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>
                                <h2 className="font-black text-slate-900 text-2xl uppercase italic leading-none">LIMON<span className="text-white">.SHOP</span></h2>
                                <p className="text-[10px] font-bold text-yellow-900 uppercase tracking-[0.2em] mt-2 opacity-70">Свежесть в каждом заказе</p>
                            </div>

                            {/* Menyu Ichidagi Linklar */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">

                                {/* ASOSIY NAVIGATION */}
                                <div className="space-y-3">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Основные</p>
                                    <nav className="space-y-2">
                                        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-4 p-4 bg-slate-50 text-slate-900 rounded-2xl font-black hover:bg-yellow-50 border-2 border-transparent hover:border-yellow-200 transition-all">
                                            <Home size={20} className="text-yellow-500" /> ГЛАВНАЯ
                                        </Link>
                                        <Link href="/about" onClick={() => setIsOpen(false)} className="flex items-center gap-4 p-4 bg-slate-50 text-slate-900 rounded-2xl font-black hover:bg-green-50 border-2 border-transparent hover:border-green-200 transition-all">
                                            <Info size={20} className="text-green-500" /> О НАС
                                        </Link>
                                        <Link href="/map" onClick={() => setIsOpen(false)} className="flex items-center gap-4 p-4 bg-slate-50 text-slate-900 rounded-2xl font-black hover:bg-blue-50 border-2 border-transparent hover:border-blue-200 transition-all">
                                            <MapPin size={20} className="text-blue-500" /> КАРТА ДОСТАВКИ
                                        </Link>
                                    </nav>
                                </div>

                                {/* KATEGORIYALAR SEKSIYASI */}
                                <div className="pt-2">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Категории продуктов</p>
                                    <div className="grid grid-cols-1 gap-2">
                                        {menuCats.map(cat => (
                                            <Link
                                                key={cat.slug}
                                                href={`/category/${cat.slug}`}
                                                onClick={() => setIsOpen(false)}
                                                className="flex items-center justify-between p-4 bg-white border-2 border-slate-100 rounded-2xl text-sm font-black text-slate-800 hover:bg-yellow-400 hover:border-yellow-400 transition-all group"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <span className="bg-slate-50 p-2 rounded-xl group-hover:bg-white transition-colors">{cat.icon}</span>
                                                    <span className="uppercase tracking-tighter">{cat.name}</span>
                                                </div>
                                                <ArrowLeft size={16} className="rotate-180 text-slate-300 group-hover:text-slate-900" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* KONTAKTLAR (Pastki qism chiroyli chiqishi uchun) */}
                                <div className="p-6 bg-slate-900 rounded-[2rem] text-white">
                                    <p className="text-[9px] font-black text-yellow-400 uppercase tracking-[0.2em] mb-3">Нужна помощь?</p>
                                    <a href="tel:+998901234567" className="flex items-center gap-3 mb-2">
                                        <Phone size={18} className="text-white" />
                                        <span className="font-bold text-sm">+998 90 123 45 67</span>
                                    </a>
                                    <p className="text-slate-400 text-[11px]">Работаем 24/7 для вас</p>
                                </div>
                            </div>

                            {/* Eng pastki qism */}
                            <div className="p-6 bg-slate-50 text-center">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Version 1.0.2</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    )
}
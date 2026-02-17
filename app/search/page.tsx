'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Search, X, Flame, Share2, Sparkles, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { triggerHaptic } from '@/app/utils/haptic'
import Link from 'next/link'

export default function SearchPage() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [popular, setPopular] = useState<any[]>([]) // Trenddagi mahsulotlar

    // Trenddagi mahsulotlarni yuklash (Dastlabki ko'rinish uchun)
    useEffect(() => {
        const fetchPopular = async () => {
            const { data } = await supabase
                .from('products')
                .select('*')
                .limit(4) // Masalan, eng oxirgi 4 ta mahsulot
            if (data) setPopular(data)
        }
        fetchPopular()
    }, [])

    useEffect(() => {
        const searchProducts = async () => {
            if (query.length > 1) {
                setLoading(true)
                const { data } = await supabase
                    .from('products')
                    .select('*')
                    .ilike('title', `%${query}%`)
                    .limit(20)
                if (data) setResults(data)
                setLoading(false)
            } else {
                setResults([])
            }
        }

        const timer = setTimeout(searchProducts, 300)
        return () => clearTimeout(timer)
    }, [query])

    // Ilovani ulashish funksiyasi
    const handleShare = async () => {
        triggerHaptic();
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Limon Shop',
                    text: 'Здесь самые свежие продукты! Заказывай через WhatsApp.',
                    url: window.location.origin,
                });
            } catch (err) { console.log(err) }
        }
    }

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white pb-32">
            {/* Header o'rniga maxsus Search Header */}
            <div className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md px-4 py-4 border-b border-slate-50">
                <div className="flex items-center gap-3">
                    <Link href="/">
                        <button className="p-2 bg-slate-50 rounded-full text-slate-900 active:scale-75 transition-all">
                            <ArrowLeft size={20} />
                        </button>
                    </Link>
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            autoFocus
                            type="text"
                            placeholder="Поиск продуктов..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full bg-slate-100 border-none rounded-2xl py-3.5 pl-12 pr-12 font-bold text-slate-800 outline-none focus:ring-2 ring-yellow-400 transition-all text-sm"
                        />
                        {query && (
                            <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-slate-200 rounded-full text-slate-500">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="p-4">
                {/* Natijalar ko'rinishi */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-400 font-bold text-sm uppercase tracking-widest italic">Ищем лучшее...</p>
                    </div>
                ) : results.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {results.map((p) => (
                            <ProductCard key={p.id} {...p} image={p.image_url} />
                        ))}
                    </div>
                ) : query.length > 1 ? (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🙊</div>
                        <h3 className="text-slate-800 font-black text-xl leading-tight">Ничего не нашли...</h3>
                        <p className="text-slate-400 text-sm mt-2">Попробуйте поискать что-то другое</p>
                    </div>
                ) : (
                    /* Dastlabki (bo'sh) holatda ko'rinadigan bo'limlar */
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* 1. Популярные категории (Qisqa tugmalar) */}
                        <section>
                            <div className="flex items-center gap-2 mb-4 text-slate-900 font-black uppercase text-xs tracking-widest">
                                <Sparkles size={16} className="text-yellow-500" /> Часто ищут
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['Хлеб', 'Молоко', 'Фрукты', 'Сладости', 'Напитки'].map((cat) => (
                                    <button 
                                        key={cat}
                                        onClick={() => setQuery(cat)}
                                        className="bg-white border-2 border-slate-100 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 active:bg-yellow-400 active:border-yellow-400 active:text-slate-900 transition-all shadow-sm"
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* 2. Тренды (Hot Deals) */}
                        <section>
                            <div className="flex items-center gap-2 mb-4 text-slate-900 font-black uppercase text-xs tracking-widest">
                                <Flame size={16} className="text-orange-500" /> Сегодня в тренде
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {popular.map((p) => (
                                    <ProductCard key={p.id} {...p} image={p.image_url} />
                                ))}
                            </div>
                        </section>

                        {/* 3. Share Card (Ilovani ulashish) */}
                        <section className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-[2rem] p-6 text-slate-900 relative overflow-hidden shadow-xl shadow-yellow-100">
                            <div className="relative z-10">
                                <h3 className="text-xl font-black leading-tight mb-2 uppercase italic">Посоветуйте нас друзьям!</h3>
                                <p className="text-xs font-bold opacity-80 mb-4 leading-relaxed">Поделитесь ссылкой на Limon Shop в WhatsApp — помогите близким покупать свежее!</p>
                                <button 
                                    onClick={handleShare}
                                    className="bg-slate-900 text-white flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[2px] active:scale-95 transition-all shadow-lg"
                                >
                                    <Share2 size={14} /> Поделиться
                                </button>
                            </div>
                            <Share2 className="absolute -bottom-4 -right-4 text-white/20 w-32 h-32 rotate-12" />
                        </section>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    )
}
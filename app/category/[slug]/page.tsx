'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, ShoppingBag, LayoutGrid } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CategoryPage() {
    const { slug } = useParams()
    const router = useRouter()
    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    // Декодируем название категории из URL
    const cleanTitle = slug ? decodeURIComponent(slug as string) : ''

    useEffect(() => {
        async function fetchCategoryProducts() {
            setLoading(true)
            try {
                const { data, error } = await supabase
                    .from('products')
                    .select('*')
                    .eq('category', cleanTitle)

                if (!error && data) {
                    setProducts(data)
                }
            } catch (err) {
                console.error("Ошибка загрузки:", err)
            } finally {
                setLoading(false)
            }
        }
        fetchCategoryProducts()
    }, [cleanTitle])

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white shadow-2xl pb-32 relative font-sans">
            <Header />

            <div className="px-5 py-8">
                {/* --- Навигация и Заголовок --- */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => router.back()}
                            className="p-4 bg-slate-50 text-slate-900 rounded-[1.5rem] hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-100 transition-all active:scale-90 group"
                        >
                            <ArrowLeft size={20} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <p className="text-[10px] font-black uppercase text-slate-300 tracking-[0.25em] mb-1">Витрина</p>
                            <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 leading-none">
                                {cleanTitle}
                            </h2>
                        </div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-2xl text-green-600">
                        <LayoutGrid size={20} />
                    </div>
                </div>

                {/* --- Контент --- */}
                <AnimatePresence mode="wait">
                    {loading ? (
                        /* Качественный Loader */
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-40"
                        >
                            <div className="relative w-20 h-20">
                                <div className="absolute inset-0 border-8 border-yellow-100 rounded-[2rem] rotate-45"></div>
                                <div className="absolute inset-0 border-8 border-yellow-400 border-t-transparent rounded-[2rem] rotate-45 animate-spin"></div>
                            </div>
                            <p className="mt-8 text-slate-400 font-black uppercase tracking-[0.3em] text-[10px] italic">Загрузка товаров...</p>
                        </motion.div>
                    ) : products.length > 0 ? (
                        /* Сетка товаров с анимацией появления */
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-2 gap-x-4 gap-y-8"
                        >
                            {products.map((p, index) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProductCard
                                        key={p.id}
                                        id={p.id}           // Mana shu qatorni qo'shing
                                        title={p.title}
                                        price={p.price}
                                        salePrice={p.sale_price}
                                        unit={p.unit}
                                        image={p.image_url}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        /* Красивое пустое состояние */
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20 px-10 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 flex flex-col items-center"
                        >
                            <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-slate-200/50 mb-8">
                                <ShoppingBag size={40} className="text-slate-200" />
                            </div>
                            <h3 className="text-lg font-black text-slate-800 uppercase italic leading-tight">
                                Полка пуста
                            </h3>
                            <p className="text-slate-400 font-medium text-xs mt-3 leading-relaxed">
                                К сожалению, в категории <span className="text-yellow-600 font-bold">"{cleanTitle}"</span> товаров пока нет.
                            </p>
                            <button
                                onClick={() => router.push('/')}
                                className="mt-10 px-8 py-4 bg-slate-900 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-xl shadow-slate-200"
                            >
                                К покупкам
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    )
}
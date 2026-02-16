'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/app/lib/supabase'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import { useParams } from 'next/navigation'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function CategoryPage() {
    const { slug } = useParams()
    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    // URL'dagi slugni matnga aylantirish
    const cleanTitle = slug ? decodeURIComponent(slug as string) : ''

    useEffect(() => {
        async function fetchCategoryProducts() {
            setLoading(true)
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('category', cleanTitle)

            if (!error && data) setProducts(data)
            setLoading(false)
        }
        fetchCategoryProducts()
    }, [cleanTitle])

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white shadow-2xl pb-32 relative">
            <Header />

            <div className="px-4 py-6">
                {/* Orqaga qaytish va Sarlavha - Limon uslubida */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" className="p-3 bg-yellow-400 text-yellow-900 rounded-2xl hover:bg-yellow-500 transition-all active:scale-90 shadow-lg shadow-yellow-100">
                        <ArrowLeft size={24} strokeWidth={3} />
                    </Link>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] leading-none mb-1">Категория</p>
                        <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-800 flex items-center gap-2">
                             <span className="text-green-600 italic">{cleanTitle}</span>
                        </h2>
                    </div>
                </div>

                {loading ? (
                    /* Yuklanish effekti - Sifatliroq */
                    <div className="flex flex-col items-center justify-center py-32">
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-yellow-100 rounded-full"></div>
                            <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin absolute top-0"></div>
                        </div>
                        <p className="mt-6 text-slate-400 font-black uppercase tracking-widest text-[10px]">Собираем витрину...</p>
                    </div>
                ) : products.length > 0 ? (
                    /* Mahsulotlar setkasi */
                    <div className="grid grid-cols-2 gap-4">
                        {products.map((p) => (
                            <ProductCard
                                key={p.id}
                                title={p.title}
                                price={p.price}
                                salePrice={p.sale_price}
                                unit={p.unit}
                                image={p.image_url}
                            />
                        ))}
                    </div>
                ) : (
                    /* Bo'sh holat */
                    <div className="text-center py-24 bg-yellow-50/30 rounded-[3.5rem] border-4 border-dashed border-yellow-100 mx-2 flex flex-col items-center">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl mb-6">
                             <ShoppingBag size={40} className="text-yellow-200" />
                        </div>
                        <p className="text-slate-500 font-black text-xs uppercase tracking-widest leading-loose">
                            В категории <br /> 
                            <span className="text-yellow-600">"{cleanTitle}"</span> <br /> 
                            пока ничего нет
                        </p>
                        <Link href="/" className="mt-8 text-green-600 font-black text-[10px] uppercase border-b-2 border-green-600 pb-1">
                            Вернуться на главную
                        </Link>
                    </div>
                )}
            </div>
        </main>
    )
}
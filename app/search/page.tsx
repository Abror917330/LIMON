'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/app/lib/supabase'
import ProductCard from '@/components/ProductCard'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Search, X, Flame } from 'lucide-react'

export default function SearchPage() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<any[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const searchProducts = async () => {
            if (query.length > 2) {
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

        const timer = setTimeout(searchProducts, 400)
        return () => clearTimeout(timer)
    }, [query])

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white pb-32">
            <Header />

            <div className="p-4">
                {/* Qidiruv Inputi */}
                <div className="relative mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500" size={20} />
                    <input
                        autoFocus
                        type="text"
                        placeholder="Поиск свежих продуктов..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full bg-yellow-50 border-2 border-yellow-100 rounded-3xl py-4 pl-12 pr-12 font-bold text-slate-800 outline-none focus:border-yellow-400 transition-all shadow-inner"
                    />
                    {query && (
                        <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-yellow-200 rounded-full">
                            <X size={14} />
                        </button>
                    )}
                </div>

                {/* Natijalar */}
                {loading ? (
                    <div className="flex justify-center py-20 italic text-slate-400 font-bold animate-pulse">Ищем сочные лимоны...</div>
                ) : results.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {results.map((p) => (
                            <ProductCard key={p.id} {...p} image={p.image_url} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-5xl mb-4">🍋</div>
                        <h3 className="text-slate-800 font-black uppercase italic">Что поищем?</h3>
                        <p className="text-slate-400 text-xs mt-2 uppercase tracking-widest">Введите название товара</p>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    )
}
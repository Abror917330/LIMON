'use client'
import { useFavoriteStore } from '@/store/useFavoriteStore'
import ProductCard from '@/components/ProductCard'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Heart } from 'lucide-react'

export default function FavoritesPage() {
    const favorites = useFavoriteStore((state) => state.favorites);

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white pb-32">
            <Header />
            <div className="p-5">
                <div className="flex items-center gap-3 mb-8">
                    <div className="bg-red-50 p-3 rounded-2xl text-red-500">
                        <Heart fill="currentColor" size={24} />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 italic uppercase">Избранное</h1>
                </div>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {favorites.map((p) => (
                            <ProductCard key={p.id} {...p} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-slate-50 rounded-[3rem]">
                        <div className="text-6xl mb-4">💔</div>
                        <h3 className="text-slate-800 font-bold text-lg">Пока тут пусто</h3>
                        <p className="text-slate-400 text-sm mt-1">Добавляйте товары, которые <br/> вам понравились!</p>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    )
}
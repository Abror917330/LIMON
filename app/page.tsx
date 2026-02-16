'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/app/lib/supabase'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { Apple, Leaf, Droplets, Croissant, LayoutGrid, Flame } from 'lucide-react'

const categories = [
  { name: 'Фрукты', icon: <Apple size={24} className="text-red-500" />, slug: 'фрукты' },
  { name: 'Овощи', icon: <Leaf size={24} className="text-green-600" />, slug: 'овощи' },
  { name: 'Напитки', icon: <Droplets size={24} className="text-blue-500" />, slug: 'напитки' },
  { name: 'Хлеб', icon: <Croissant size={24} className="text-orange-800" />, slug: 'хлеб' },
]

export default function Home() {
  const [popularProducts, setPopularProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_popular', true)
        .limit(10)

      if (!error && data) setPopularProducts(data)
      setLoading(false)
    }
    fetchProducts()
  }, [])

  return (
    // 'h-screen' va 'overflow-hidden' butun sahifani bitta ramkaga soladi
    <main className="h-screen max-w-xl mx-auto bg-white shadow-2xl relative flex flex-col overflow-hidden font-sans">

      {/* 1. QOTIRILGAN HEADER */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-yellow-100">
        <Header />
      </div>

      {/* 2. SURILADIGAN ASOSIY QISM (Scrollable Content) */}
      <div className="flex-1  overflow-y-auto no-scrollbar pb-32">
        <Hero />

        {/* --- KATEGORIYALAR --- */}
        <div className="px-4 py-4 flex items-center justify-between">
          <h3 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2 text-slate-800">
            <LayoutGrid size={20} className="text-green-600" /> Категории
          </h3>
        </div>

        <div className="flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar">
          {categories.map((cat) => (
            <Link
              href={`/category/${cat.slug}`}
              key={cat.name}
              className="flex-shrink-0 bg-yellow-50/50 px-6 py-5 rounded-[2.5rem] font-bold text-sm border border-yellow-100 active:scale-90 flex flex-col items-center gap-3 min-w-[110px] transition-all group"
            >
              <div className="p-3 bg-white rounded-2xl shadow-sm">
                {cat.icon}
              </div>
              <span className="text-slate-700 uppercase text-[10px] font-black tracking-widest">{cat.name}</span>
            </Link>
          ))}
        </div>

        {/* --- POPULYAR MAHSULOTLAR --- */}
        <div className="px-4 py-4 mt-4">
          <h3 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2 text-slate-800">
            <Flame size={20} className="text-orange-500" /> Популярное сейчас
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4 px-4 pb-10">
          {loading ? (
            <div className="col-span-2 flex flex-col items-center py-20">
              <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Загружаем...</p>
            </div>
          ) : popularProducts.length > 0 ? (
            popularProducts.map((p) => (
              <ProductCard
                key={p.id}
                title={p.title}
                price={p.price}
                salePrice={p.sale_price}
                unit={p.unit}
                image={p.image_url}
              />
            ))
          ) : (
            <div className="col-span-2 py-10 text-center bg-yellow-50 rounded-[2rem] mx-2">
              <p className="text-slate-400 font-bold text-xs uppercase italic text-center w-full">Здесь пока пусто</p>
            </div>
          )}
        </div>
      </div>


      <div >
        <Footer />
      </div>

    </main>
  )
}
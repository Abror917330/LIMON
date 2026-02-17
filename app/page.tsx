'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Apple, Leaf, Droplets, Croissant, LayoutGrid,
  Flame, ArrowRight, Truck, ShieldCheck, Zap, Search
} from 'lucide-react'

const categories = [
  { name: 'Фрукты', icon: <Apple size={22} />, color: 'bg-red-500', slug: 'фрукты' },
  { name: 'Овощи', icon: <Leaf size={22} />, color: 'bg-green-500', slug: 'овощи' },
  { name: 'Напитки', icon: <Droplets size={22} />, color: 'bg-blue-500', slug: 'напитки' },
  { name: 'Хлеб', icon: <Croissant size={22} />, color: 'bg-orange-600', slug: 'хлеб' },
]

export default function Home() {
  const [popularProducts, setPopularProducts] = useState<any[]>([])
  const [banners, setBanners] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const { data: products } = await supabase
        .from('products')
        .select('*')
        .eq('is_popular', true)
        .limit(10)

      const { data: bannerData } = await supabase
        .from('banners')
        .select('*')

      if (products) setPopularProducts(products)
      if (bannerData) setBanners(bannerData)
      setLoading(false)
    }
    fetchData()
  }, [])

  const mainBanners = banners.filter(b => b.type === 'main')
  const promoBanners = banners.filter(b => b.type === 'promo')

  return (
    <main className="h-screen max-w-xl mx-auto bg-white relative flex flex-col overflow-hidden font-sans border-x border-slate-100">

      {/* 1. HEADER */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-slate-50">
        <Header />
      </div>

      {/* 2. SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">

        {/* --- MAIN BANNER SLIDER --- */}
        <div className="px-5 py-4 overflow-hidden">
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory">
            {mainBanners.length > 0 ? mainBanners.map((banner) => (
              <div key={banner.id} className="min-w-full snap-center">
                <div className="relative h-56 rounded-[3rem] overflow-hidden border-2 border-slate-900 shadow-xl">
                  <img src={banner.image_url} className="w-full h-full object-cover" alt={banner.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                    <h2 className="text-white font-black text-2xl uppercase italic leading-none mb-2">{banner.title}</h2>
                    <p className="text-white/80 text-xs font-bold mb-4 line-clamp-2">{banner.description}</p>
                    <Link href={`/category/${banner.link_to}`} className="w-max bg-yellow-400 text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                      <Search size={14} strokeWidth={3} /> Искать сейчас
                    </Link>
                  </div>
                </div>
              </div>
            )) : (
              <div className="min-w-full bg-slate-900 h-56 rounded-[3rem] flex items-center justify-center border-4 border-yellow-400">
                <span className="text-white font-black uppercase italic">Limon Shop Premium</span>
              </div>
            )}
          </div>
        </div>

        {/* --- FEATURES --- */}
        <div className="flex justify-between px-8 py-4 mb-4 border-y border-slate-50 bg-slate-50/50">
          {[
            { icon: <Truck size={18} />, label: "Быстрая", sub: "доставка", col: "text-green-600" },
            { icon: <Zap size={18} />, label: "Всегда", sub: "свежее", col: "text-yellow-600" },
            { icon: <ShieldCheck size={18} />, label: "Лучшая", sub: "цена", col: "text-blue-600" }
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center ${feat.col} border border-slate-100`}>
                {feat.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase text-slate-900 leading-none">{feat.label}</span>
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">{feat.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* --- PROMO BANNER (TUZATILDI) --- */}
        {promoBanners.length > 0 && (
          <div className="px-5 mb-8">
            <motion.div whileTap={{ scale: 0.98 }} className="bg-slate-900 rounded-[2.5rem] p-7 relative overflow-hidden border-2 border-slate-900 shadow-2xl min-h-[180px] flex items-center">
              <div className="relative z-10 w-2/3">
                <span className="bg-yellow-400 text-slate-900 text-[10px] font-black px-3 py-1 rounded-full uppercase mb-3 inline-block">
                  Спецпредложение
                </span>
                <h4 className="text-white font-black text-2xl uppercase italic leading-tight mb-2">
                  {promoBanners[0].title}
                </h4>
                <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-5 italic">
                  {promoBanners[0].description}
                </p>
                <Link href={`/category/${promoBanners[0].link_to}`} className="bg-white text-slate-900 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 border-white hover:bg-transparent hover:text-white transition-all inline-block">
                  Забрать выгоду
                </Link>
              </div>
              {/* Rasm endi tiniq va o'ng tomonda chiroyli turadi */}
              <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-44 h-44">
                <img
                  src={promoBanners[0].image_url}
                  className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(250,204,21,0.3)]"
                  alt="promo"
                />
              </div>
            </motion.div>
          </div>
        )}

        {/* --- CATEGORIES --- */}
        <div className="px-6 flex items-center justify-between mb-4">
          <h3 className="text-lg font-black uppercase italic tracking-tighter text-slate-900">Категории</h3>
          <Link href="/categories" className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
            Смотреть все <ArrowRight size={12} />
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto px-5 pb-6 no-scrollbar">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="flex-shrink-0 bg-white p-4 rounded-[2.5rem] border-2 border-slate-50 flex flex-col items-center gap-3 min-w-[100px] shadow-sm hover:border-yellow-400 transition-all">
              <div className={`${cat.color} text-white p-3 rounded-2xl shadow-lg`}>
                {cat.icon}
              </div>
              <span className="text-slate-900 text-[9px] font-black uppercase tracking-tighter">{cat.name}</span>
            </Link>
          ))}
        </div>

        {/* --- POPULAR PRODUCTS --- */}
        <div className="px-6 flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center">
            <Flame size={20} className="text-orange-500" />
          </div>
          <h3 className="text-lg font-black uppercase italic tracking-tighter text-slate-900">Хиты продаж</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 px-5 pb-10">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="h-64 bg-slate-50 rounded-[2.5rem] animate-pulse border-2 border-white shadow-sm" />
            ))
          ) : popularProducts.length > 0 ? (
            popularProducts.map((p) => (
              <ProductCard
                key={p.id}
                id={p.id}           // Mana shu qatorni qo'shing
                title={p.title}
                price={p.price}
                salePrice={p.sale_price}
                unit={p.unit}
                image={p.image_url}
              />
            ))
          ) : (
            <div className="col-span-2 py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem]">
              <p className="text-slate-300 font-black uppercase text-xs">Магазин пополняется...</p>
            </div>
          )}
        </div>
      </div>

      {/* 3. FOOTER */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <Footer />
      </div>
    </main>
  )
}
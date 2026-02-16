// app/about/page.tsx
'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Truck, ShieldCheck, Clock, Star } from 'lucide-react'

export default function AboutPage() {
    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white">
            <Header />
            <div className="p-6 space-y-8">
                <div className="bg-slate-900 p-12 rounded-[3rem] text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20"><Star className="text-yellow-400" size={100} /></div>
                    <h1 className="text-4xl font-black text-yellow-400 italic uppercase relative z-10">Limon Shop</h1>
                    <p className="text-white font-bold mt-2 text-xs uppercase tracking-[0.3em]">Качество №1</p>
                </div>

                <section className="bg-yellow-50 p-6 rounded-[2.5rem] border-2 border-yellow-200">
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 mb-4 italic">Кто мы такие?</h2>
                    <p className="text-slate-800 leading-relaxed font-bold text-base">
                        Мы — команда энтузиастов, которые верят, что свежие продукты должны быть доступны каждому. Наш магазин работает напрямую с лучшими садами и фермами, чтобы вы получали только самое лучшее.
                    </p>
                </section>

                <div className="space-y-4">
                    {[
                        { icon: <Truck className="text-blue-600" />, title: "Экспресс доставка", desc: "До двери за 30-60 минут" },
                        { icon: <ShieldCheck className="text-green-600" />, title: "Гарантия свежести", desc: "Не понравится — вернем деньги" },
                        { icon: <Clock className="text-orange-600" />, title: "Всегда онлайн", desc: "Принимаем заказы 24/7" }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-5 p-6 bg-slate-900 rounded-[2rem] shadow-lg">
                            <div className="bg-white p-3 rounded-2xl">{item.icon}</div>
                            <div>
                                <h4 className="font-black text-white uppercase text-sm">{item.title}</h4>
                                <p className="text-slate-400 text-xs font-bold uppercase mt-1">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    )
}
'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Truck, ShieldCheck, Clock, Star, Heart, Award } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AboutPage() {
    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white shadow-2xl pb-10">
            <Header />
            
            <div className="p-6 space-y-10">
                {/* --- ГЛАВНЫЙ БАННЕР --- */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative bg-slate-900 p-12 rounded-[3.5rem] text-center overflow-hidden shadow-2xl shadow-slate-200"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
                        <Star className="text-yellow-400" size={120} fill="currentColor" />
                    </div>
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="bg-yellow-400 p-3 rounded-2xl mb-6 shadow-xl shadow-yellow-500/20">
                            <Award className="text-slate-900" size={32} />
                        </div>
                        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter">
                            ЛИМОН <span className="text-yellow-400">SHOP</span>
                        </h1>
                        <p className="text-slate-400 font-bold mt-3 text-[10px] uppercase tracking-[0.4em]">
                            Экосистема свежести
                        </p>
                    </div>
                </motion.div>

                {/* --- О НАС (КТО МЫ?) --- */}
                <section className="relative px-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-1 w-12 bg-yellow-400 rounded-full"></div>
                        <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 italic">Наш путь</h2>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 relative">
                        <p className="text-slate-700 leading-relaxed font-bold text-base italic">
                            Мы не просто магазин, мы — мост между фермерским садом и вашим столом. 
                            Наша миссия — отобрать каждый фрукт и овощ так, как если бы мы выбирали его для своей семьи. 
                            Без посредников, без компромиссов в качестве.
                        </p>
                        <Heart className="absolute bottom-4 right-6 text-red-100" size={40} fill="currentColor" />
                    </div>
                </section>

                {/* --- ПРЕИМУЩЕСТВА (КАРТОЧКИ) --- */}
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { 
                            icon: <Truck size={24} />, 
                            title: "Экспресс доставка", 
                            desc: "До вашего порога за 30-60 минут", 
                            bg: "bg-blue-50", 
                            iconColor: "text-blue-600" 
                        },
                        { 
                            icon: <ShieldCheck size={24} />, 
                            title: "Гарантия свежести", 
                            desc: "Контроль качества каждого плода", 
                            bg: "bg-green-50", 
                            iconColor: "text-green-600" 
                        },
                        { 
                            icon: <Clock size={24} />, 
                            title: "Всегда на связи", 
                            desc: "Принимаем заказы без выходных 24/7", 
                            bg: "bg-orange-50", 
                            iconColor: "text-orange-600" 
                        }
                    ].map((item, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-6 p-6 bg-white border border-slate-50 rounded-[2.2rem] shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className={`${item.bg} ${item.iconColor} p-4 rounded-2xl shadow-inner`}>
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="font-black text-slate-800 uppercase text-xs tracking-tight">{item.title}</h4>
                                <p className="text-slate-400 text-[11px] font-bold uppercase mt-1 tracking-tighter">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* --- СТАТИСТИКА (ДЛЯ ДОВЕРИЯ) --- */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-yellow-400 p-8 rounded-[2.5rem] text-center">
                        <span className="block text-3xl font-black text-slate-900">5k+</span>
                        <span className="text-[10px] font-bold uppercase text-slate-900/60 tracking-widest mt-1 block">Клиентов</span>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-[2.5rem] text-center">
                        <span className="block text-3xl font-black text-yellow-400">100%</span>
                        <span className="text-[10px] font-bold uppercase text-white/40 tracking-widest mt-1 block">Органика</span>
                    </div>
                </div>
            </div>

            
            <div className='mt-15'>
                <Footer />
            </div>
        </main>
    )
}
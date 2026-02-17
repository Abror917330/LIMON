'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { MapPin, Phone, Navigation, Clock, Globe, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function MapPage() {
    const phoneNumber = "+996 557 559 491"; // Raqamni o'qishga qulay qildik
    const addressName = "Узген, Мажрумтол";
    const coordinates = "40.764250, 73.308611"; // Google Maps uchun format

    // Google Maps Iframe linki (Siz aytgan koordinata bo'yicha)
    const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3023.7!2d73.308611!3d40.764250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sru!2skg!4v1700000000000!5m2!1sru!2skg`;

    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white shadow-2xl pb-10 font-sans">
            <Header />

            <div className="p-6 space-y-8">
                {/* --- ЗАГОЛОВОК --- */}
                <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-black uppercase text-green-600 tracking-[0.3em] italic">Найти нас легко</p>
                    <h1 className="text-3xl font-black text-slate-900 uppercase italic leading-none">
                        Наш магазин <br /> <span className="text-yellow-400">в Мажрумтоле</span>
                    </h1>
                </div>

                {/* --- REAL GOOGLE MAPS BLOCK --- */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative w-full h-[350px] bg-slate-100 rounded-[3.5rem] overflow-hidden border-8 border-slate-50 shadow-2xl shadow-yellow-100/50"
                >
                    <iframe
                        src={mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="grayscale-[0.2] contrast-[1.1]"
                    ></iframe>

                    {/* Map Label Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl flex items-center justify-between border border-white">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-400 p-2 rounded-xl text-slate-900">
                                    <MapPin size={18} fill="currentColor" />
                                </div>
                                <span className="font-black text-[11px] text-slate-800 uppercase italic">{addressName}</span>
                            </div>
                            <Share2 size={18} className="text-slate-400" />
                        </div>
                    </div>
                </motion.div>

                {/* --- ИНФОРМАЦИОННЫЕ КАРТОЧКИ --- */}
                <div className="grid grid-cols-1 gap-4">
                    <div className="bg-slate-900 p-8 rounded-[3rem] text-white space-y-8 shadow-xl relative overflow-hidden">
                        {/* Background dekor */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl"></div>

                        {/* Адрес */}
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="bg-white/10 p-4 rounded-2xl text-yellow-400 shadow-inner">
                                <Navigation size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Точный адрес</p>
                                <p className="font-black text-lg italic text-white uppercase tracking-tighter">{addressName}</p>
                            </div>
                        </div>

                        {/* Телефон */}
                        <a href={`tel:${phoneNumber.replace(/\s/g, '')}`} className="flex items-center gap-6 relative z-10 group active:scale-95 transition-transform">
                            <div className="bg-white/10 p-4 rounded-2xl text-green-400 group-hover:bg-green-400 group-hover:text-slate-900 transition-all">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Связаться с нами</p>
                                <p className="font-black text-2xl italic text-white tracking-tighter">{phoneNumber}</p>
                            </div>
                        </a>

                        {/* График */}
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="bg-white/10 p-4 rounded-2xl text-blue-400">
                                <Clock size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Часы работы</p>
                                <p className="font-black text-lg italic text-white uppercase tracking-tighter">08:00 — 22:00 <span className="text-[10px] text-slate-400 ml-2">Без выходных</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Кнопка навигатора */}
                    <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${coordinates}`}
                        target="_blank"
                        className="w-full bg-yellow-400 p-7 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-xl shadow-yellow-100 active:scale-95 transition-all group"
                    >
                        <Globe size={24} className="text-slate-900 group-hover:rotate-12 transition-transform" />
                        <span className="font-black text-slate-900 uppercase italic tracking-widest text-xs">Проложить маршрут</span>
                    </a>
                </div>
            </div>

            <div className='mt-15'>
                <Footer />
            </div>


        </main>
    )
}
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Share, PlusSquare, Download } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function InstallGuide() {
    const [show, setShow] = useState(false);
    const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other');

    useEffect(() => {
        // Platformani aniqlash
        const userAgent = window.navigator.userAgent.toLowerCase();
        if (/iphone|ipad|ipod/.test(userAgent)) setPlatform('ios');
        else if (/android/.test(userAgent)) setPlatform('android');
        
        // Agar ilova sifatida ochilmagan bo'lsa, 5 soniyadan keyin ko'rsatish
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
        if (!isStandalone) {
            const timer = setTimeout(() => setShow(true), 5000);
            return () => clearTimeout(timer);
        }
    }, []);

    if (!show) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[300] flex items-end justify-center p-4 bg-black/40 backdrop-blur-sm">
                <motion.div 
                    initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                    className="bg-white w-full max-w-md rounded-[2.5rem] p-8 pb-10 relative shadow-2xl"
                >
                    <button onClick={() => setShow(false)} className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full"><X size={20}/></button>
                    
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 bg-yellow-400 rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-yellow-100 mb-4">
                            <Download size={40} className="text-slate-900" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 leading-tight">Установите Limon Shop <br/> на главный экран</h3>
                        
                        <div className="space-y-6 pt-4">
                            {platform === 'ios' ? (
                                <div className="flex flex-col items-center gap-4 text-slate-600 font-medium">
                                    <p className="flex items-center gap-2">1. Нажмите на нижнюю кнопку <span className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Share size={18}/></span></p>
                                    <p className="flex items-center gap-2">2. Выберите <span className="p-2 bg-slate-50 text-slate-900 rounded-lg font-bold">На экран «Домой»</span> <PlusSquare size={18}/></p>
                                </div>
                            ) : (
                                <p className="text-slate-500 font-medium italic">Нажмите на три точки (⋮) и выберите <br/> <span className="text-slate-900 font-bold">"Установить приложение"</span></p>
                            )}
                        </div>

                        <button 
                            onClick={() => setShow(false)}
                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold mt-6 active:scale-95 transition-all"
                        >
                            Понятно, спасибо!
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )
}
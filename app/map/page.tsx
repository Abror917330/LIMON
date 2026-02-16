// app/map/page.tsx
'use client'
import Header from '@/components/Header'
import { MapPin, Phone, Instagram } from 'lucide-react'

export default function MapPage() {
    return (
        <main className="min-h-screen max-w-xl mx-auto bg-white">
            <Header />
            <div className="p-6 space-y-6">
                <h1 className="text-3xl font-black uppercase italic text-slate-900 border-l-8 border-yellow-400 pl-4">Где мы?</h1>

                {/* Karta o'rniga vizual blok */}
                <div className="w-full h-80 bg-slate-200 rounded-[3rem] overflow-hidden border-4 border-slate-900 relative">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d187232.09135081267!2d69.13928189871146!3d41.28251253678074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc579e0f3%3A0x3379986aa9f9169!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1700000000000"
                        className="w-full h-full border-none grayscale contrast-125"
                        allowFullScreen
                    ></iframe>
                </div>

                <div className="bg-slate-900 p-8 rounded-[3rem] text-white space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-yellow-400 p-3 rounded-2xl text-slate-900"><MapPin /></div>
                        <p className="font-black uppercase text-sm tracking-tighter text-yellow-400">г. Ташкент, ул. Свежести, 7</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-green-500 p-3 rounded-2xl text-white"><Phone /></div>
                        <p className="font-black uppercase text-sm tracking-tighter">+998 90 123 45 67</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-pink-500 p-3 rounded-2xl text-white"><Instagram /></div>
                        <p className="font-black uppercase text-sm tracking-tighter">@limon_shop_uz</p>
                    </div>
                </div>
            </div>
        </main>
    )
}
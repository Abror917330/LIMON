'use client'
import { Home, Search, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCartStore } from '@/store/useCartStore'
import { useState } from 'react'
import CartDrawer from './CartDrawer'

export default function Footer() {
    const pathname = usePathname();
    const { items } = useCartStore();
    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white/90 backdrop-blur-xl border-t border-yellow-100 px-8 py-4 pb-9 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    
                    <Link href="/" className={`flex flex-col items-center gap-1 ${pathname === '/' ? 'text-green-600' : 'text-slate-400'}`}>
                        <Home size={24} strokeWidth={pathname === '/' ? 3 : 2} />
                        <span className="text-[9px] font-black uppercase tracking-widest">Дом</span>
                    </Link>

                    {/* Markaziy qidiruv tugmasi */}
                    <Link href="/search" className={`p-4 rounded-[2rem] -mt-12 shadow-xl transition-all active:scale-90 ${
                        pathname === '/search' ? 'bg-green-500 text-white rotate-12' : 'bg-yellow-400 text-yellow-900'
                    }`}>
                        <Search size={28} strokeWidth={3} />
                    </Link>

                    <button 
                        onClick={() => setIsCartOpen(true)}
                        className={`flex flex-col items-center gap-1 relative ${isCartOpen ? 'text-green-600' : 'text-slate-400'}`}
                    >
                        <ShoppingBag size={24} strokeWidth={2} />
                        {items.length > 0 && (
                            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black border-2 border-white">
                                {items.length}
                            </span>
                        )}
                        <span className="text-[9px] font-black uppercase tracking-widest">Заказы</span>
                    </button>

                </div>
            </div>
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    )
}
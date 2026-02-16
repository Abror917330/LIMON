'use client'
import { Plus, Minus, ShoppingCart, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/useCartStore'
import { motion, AnimatePresence } from 'framer-motion'
import { triggerHaptic } from '@/app/utils/haptic'

interface ProductProps {
    title: string;
    price: number;
    salePrice?: number;
    image: string;
    unit: 'шт' | 'кг';
}

export default function ProductCard({ title, price, salePrice, image, unit }: ProductProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [amount, setAmount] = useState(unit === 'кг' ? 0.5 : 1);

    const addItem = useCartStore((state) => state.addItem);
    const currentPrice = salePrice || price;
    const totalPrice = (currentPrice * amount).toFixed(2);

    const handleAddToCart = () => {
        // 1. Vibratsiya berish
        triggerHaptic();
        
        // 2. Savatga qo'shish
        addItem({
            id: title, // Amaliyotda bu yerda mahsulotning bazadagi ID si bo'lishi kerak
            title,
            amount,
            unit,
            totalPrice: Number(totalPrice)
        });

        // 3. Modalni yopish
        setIsOpen(false);
    };

    return (
        <>
            {/* --- 1. ASOSIY KARTA (VITRINA) --- */}
            <motion.div
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsOpen(true)}
                className="bg-white rounded-[2.5rem] p-4 border-2 border-slate-50 shadow-sm active:border-yellow-200 transition-all group relative overflow-hidden"
            >
                {/* Aksiya belgisi */}
                {salePrice && (
                    <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Zap size={10} fill="currentColor" /> SALE
                    </div>
                )}

                {/* Mahsulot rasmi */}
                <div className="aspect-square w-full mb-3 overflow-hidden rounded-[2rem] bg-slate-50 flex items-center justify-center p-4">
                    <img 
                        src={image} 
                        alt={title} 
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                    />
                </div>

                {/* Mahsulot ma'lumotlari */}
                <div className="px-1">
                    <h4 className="font-bold text-slate-800 text-sm leading-tight line-clamp-2 min-h-[36px] mb-2">{title}</h4>
                    
                    <div className="flex flex-col mb-3">
                        {salePrice && (
                            <span className="text-[10px] text-slate-400 line-through font-bold leading-none">{price} с</span>
                        )}
                        <div className="flex items-center gap-1">
                            <span className="text-xl font-black text-green-600 italic leading-none">{currentPrice} с</span>
                            <span className="text-[9px] text-slate-400 font-black uppercase">/ {unit}</span>
                        </div>
                    </div>

                    {/* Tanlash tugmasi */}
                    <div className="w-full bg-slate-900 text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center shadow-lg shadow-slate-200">
                        Выбрать
                    </div>
                </div>
            </motion.div>

            {/* --- 2. MODAL OYNA (BOTTOM SHEET STYLE) --- */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                        <motion.div 
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="bg-white w-full max-w-md rounded-t-[3rem] sm:rounded-[3rem] overflow-hidden relative shadow-2xl pb-8"
                        >
                            {/* Yopish tugmasi */}
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="absolute top-6 right-6 z-10 bg-slate-100 p-2 rounded-full text-slate-800 active:scale-75 transition-transform"
                            >
                                <X size={20} />
                            </button>

                            {/* Modal rasmi */}
                            <div className="h-64 bg-gradient-to-b from-yellow-50 to-white p-10 flex items-center justify-center">
                                <img src={image} alt={title} className="max-h-full drop-shadow-2xl object-contain animate-in zoom-in-75 duration-300" />
                            </div>

                            <div className="p-8 pt-0">
                                <div className="mb-6">
                                    <h2 className="text-2xl font-black text-slate-900 mb-1 leading-tight">{title}</h2>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Свежий завоз</span>
                                    </div>
                                </div>

                                {/* Hisoblagich (Counter) */}
                                <div className="flex items-center justify-between bg-slate-50 border-2 border-slate-100 p-3 rounded-[2.2rem] mb-8">
                                    <button
                                        onClick={() => {
                                            triggerHaptic();
                                            setAmount(Math.max(unit === 'кг' ? 0.1 : 1, amount - (unit === 'кг' ? 0.1 : 1)));
                                        }}
                                        className="bg-white w-14 h-14 rounded-[1.5rem] shadow-sm flex items-center justify-center text-slate-900 active:bg-yellow-400 active:scale-90 transition-all"
                                    >
                                        <Minus size={24} strokeWidth={3} />
                                    </button>

                                    <div className="text-center px-4">
                                        <span className="text-3xl font-black text-slate-900 italic leading-none">
                                            {amount.toFixed(unit === 'кг' ? 1 : 0)}
                                        </span>
                                        <span className="text-[10px] block font-black text-slate-400 uppercase tracking-widest mt-1">{unit}</span>
                                    </div>

                                    <button
                                        onClick={() => {
                                            triggerHaptic();
                                            setAmount(Math.min(20, amount + (unit === 'кг' ? 0.1 : 1)));
                                        }}
                                        className="bg-white w-14 h-14 rounded-[1.5rem] shadow-sm flex items-center justify-center text-slate-900 active:bg-yellow-400 active:scale-90 transition-all"
                                    >
                                        <Plus size={24} strokeWidth={3} />
                                    </button>
                                </div>

                                {/* Savatga qo'shish tugmasi */}
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-xl shadow-green-100 active:scale-95 transition-all"
                                >
                                    <ShoppingCart size={22} />
                                    <span className="text-lg uppercase italic tracking-tighter">В корзину — {totalPrice} с</span>
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
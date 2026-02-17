'use client'
import { ShoppingBasket, X, Send, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { motion, AnimatePresence } from 'framer-motion'
import { triggerHaptic } from '@/app/utils/haptic'

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { items, removeItem, clearCart } = useCartStore();
    
    // Umumiy narx
    const grandTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);

    const sendOrder = () => {
        triggerHaptic();
        if (items.length === 0) return;

        let text = "🛒 *Новый заказ (Limon Shop):*\n\n";
        items.forEach((item, i) => {
            text += `${i + 1}. *${item.title}*\n   ${item.amount} ${item.unit} = ${item.totalPrice} сом\n`;
        });
        text += `\n💰 *Общая сумма: ${grandTotal.toFixed(2)} сом*`;
        text += `\n\n📍 Пожалуйста, свяжитесь со мной для уточнения адреса.`;

        // Siz aytgan raqam: +996 557 559 491
        const phone = "996557559491"; 
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
    };

    const handleRemove = (id: string) => {
        triggerHaptic();
        removeItem(id);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* --- FONNI QORAYTIRISH --- */}
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150]"
                    />

                    {/* --- SAVATCHA OYNASI --- */}
                    <motion.div 
                        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 bg-white z-[160] rounded-t-[3rem] shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
                    >
                        {/* HEADER */}
                        <div className="p-6 bg-yellow-400 flex justify-between items-center shrink-0">
                            <div className="flex items-center gap-2 text-slate-900 font-black italic">
                                <div className="bg-white/30 p-2 rounded-xl">
                                    <ShoppingBag size={22} />
                                </div>
                                <span className="uppercase tracking-tighter text-lg">Корзина ({items.length})</span>
                            </div>
                            <button 
                                onClick={onClose} 
                                className="p-2 bg-slate-900/10 hover:bg-slate-900/20 rounded-full text-slate-900 transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* MAHSULOTLAR RO'YXATI */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white custom-scrollbar">
                            {items.length === 0 ? (
                                <div className="text-center py-20 flex flex-col items-center">
                                    <div className="bg-slate-50 p-8 rounded-full mb-4">
                                        <ShoppingBasket size={60} className="text-slate-200" />
                                    </div>
                                    <p className="text-slate-400 font-black uppercase text-xs tracking-[0.2em]">Ваша корзина пуста 🍋</p>
                                    <button 
                                        onClick={onClose}
                                        className="mt-6 text-green-600 font-bold border-b-2 border-green-600 pb-1 italic"
                                    >
                                        Вернуться к покупкам
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div 
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        key={item.id} 
                                        className="flex justify-between items-center bg-slate-50 p-4 rounded-[2rem] border-2 border-slate-100 shadow-sm"
                                    >
                                        <div className="flex-1">
                                            <p className="font-black text-slate-800 leading-tight mb-1">{item.title}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="bg-green-100 text-green-700 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">
                                                    {item.amount} {item.unit}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-black text-lg text-slate-900 italic">{item.totalPrice.toFixed(2)} с</span>
                                            <button 
                                                onClick={() => handleRemove(item.id)} 
                                                className="p-3 text-red-400 hover:text-red-600 active:scale-75 transition-all bg-white rounded-2xl shadow-sm border border-slate-100"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* FOOTER (ORDER BUTTON) */}
                        {items.length > 0 && (
                            <div className="p-8 border-t-2 border-dashed border-slate-100 bg-white pb-10">
                                <div className="flex justify-between items-end mb-6 px-2">
                                    <div className="flex flex-col">
                                        <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Итого к оплате</span>
                                        <span className="text-xs text-slate-400 font-medium italic">Без учета доставки</span>
                                    </div>
                                    <span className="text-4xl font-black text-green-600 italic tracking-tighter">
                                        {grandTotal.toFixed(2)} <span className="text-xl">с</span>
                                    </span>
                                </div>
                                
                                <button 
                                    onClick={sendOrder} 
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-5 rounded-[2.2rem] flex items-center justify-center gap-3 shadow-2xl shadow-green-200 active:scale-95 transition-all uppercase tracking-tighter text-lg"
                                >
                                    <Send size={22} className="rotate-[-10deg]" />
                                    Оформить через WhatsApp
                                </button>
                                
                                <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-tight">
                                    Нажмите для автоматического формирования сообщения
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
'use client'
import { ShoppingBasket, X, Send, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const { items, removeItem, clearCart } = useCartStore();
    const grandTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);

    const sendOrder = () => {
        let text = "🛒 *Новый заказ (Limon Shop):*\n\n";
        items.forEach((item, i) => {
            text += `${i + 1}. *${item.title}*\n   ${item.amount} ${item.unit} = ${item.totalPrice} сом\n`;
        });
        text += `\n💰 *Общая сумма: ${grandTotal.toFixed(2)} сом*`;

        const phone = "998901234567"; // O'zingizni raqamingizni yozing
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Fonni qoraytirish */}
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150]"
                    />
                    {/* Savat oynasi */}
                    <motion.div 
                        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 bg-white z-[160] rounded-t-[3rem] shadow-2xl max-h-[85vh] flex flex-col overflow-hidden"
                    >
                        <div className="p-6 bg-yellow-400 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-yellow-900 font-black italic">
                                <ShoppingBasket size={24} />
                                <span className="uppercase tracking-tighter">Корзина ({items.length})</span>
                            </div>
                            <button onClick={onClose} className="p-2 bg-white/20 rounded-full text-yellow-900"><X /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white">
                            {items.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Ваша корзина пуста 🍋</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center bg-slate-50 p-4 rounded-3xl border-2 border-slate-100">
                                        <div>
                                            <p className="font-black text-slate-800">{item.title}</p>
                                            <p className="text-[10px] font-bold text-green-600 uppercase">{item.amount} {item.unit}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-black text-slate-900">{item.totalPrice} с</span>
                                            <button onClick={() => removeItem(item.id)} className="text-red-400 active:scale-75 transition-all">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-8 border-t-2 border-dashed border-yellow-200 bg-white pb-12">
                                <div className="flex justify-between items-center mb-6 px-2">
                                    <span className="text-slate-400 font-black uppercase text-xs">Итого к оплате:</span>
                                    <span className="text-3xl font-black text-green-600 italic">{grandTotal.toFixed(2)} с</span>
                                </div>
                                <button 
                                    onClick={sendOrder} 
                                    className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-xl shadow-green-200 active:scale-95 transition-all uppercase tracking-tighter"
                                >
                                    <Send size={20} />
                                    Оформить заказ
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
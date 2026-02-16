import { ShoppingBasket, X, Send } from 'lucide-react'
import { useState } from 'react'

// Savatdagi mahsulot turi
interface CartItem {
    id: string;
    title: string;
    amount: number;
    unit: string;
    totalPrice: number;
}

export default function FloatingCart({ items }: { items: CartItem[] }) {
    const [isOpen, setIsOpen] = useState(false);

    // Umumiy narxni hisoblash
    const grandTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);

    const sendToWhatsApp = () => {
        let message = "🛒 *Новый заказ:*\n\n";
        
        items.forEach((item, index) => {
            message += `${index + 1}. *${item.title}*\n`;
            message += `   ${item.amount} ${item.unit} x ${item.totalPrice / item.amount} = ${item.totalPrice} сом\n`;
        });

        message += `\n💰 *Итого к оплате: ${grandTotal.toFixed(2)} сом*`;
        
        const url = `https://wa.me/998901234567?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }

    if (items.length === 0) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[60]">
            {/* 1. Dumaloq savat tugmasi */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="bg-green-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all relative"
            >
                <ShoppingBasket size={30} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-bold border-2 border-white">
                    {items.length}
                </span>
            </button>

            {/* 2. Savat ochilgandagi oyna */}
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-[350px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-black text-slate-900">Корзина</h3>
                            <button onClick={() => setIsOpen(false)} className="text-slate-400"><X size={20}/></button>
                        </div>

                        {/* Mahsulotlar ro'yxati */}
                        <div className="max-h-[300px] overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
                            {items.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl">
                                    <div>
                                        <p className="font-bold text-sm text-slate-800">{item.title}</p>
                                        <p className="text-[10px] text-slate-500">{item.amount} {item.unit}</p>
                                    </div>
                                    <p className="font-black text-slate-900">{item.totalPrice} с</p>
                                </div>
                            ))}
                        </div>

                        {/* Jami va Yuborish */}
                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center mb-4 px-2">
                                <span className="text-slate-500 font-bold">Итого:</span>
                                <span className="text-2xl font-black text-green-600">{grandTotal.toFixed(2)} с</span>
                            </div>
                            <button 
                                onClick={sendToWhatsApp}
                                className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-100"
                            >
                                <Send size={18} />
                                <span>ЗАКАЗАТЬ В WHATSAPP</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
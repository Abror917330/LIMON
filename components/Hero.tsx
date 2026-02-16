export default function Hero() {
    return (
        <div className="px-4 py-6">
            <div className="relative overflow-hidden bg-yellow-400 rounded-[2.5rem] p-8 shadow-xl shadow-yellow-200 text-slate-900">
                <div className="relative z-10">
                    <span className="inline-block bg-white/40 backdrop-blur-sm text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                        Акция недели 🍋
                    </span>
                    <h2 className="text-3xl font-black leading-none mb-4 tracking-tighter">
                        СВЕЖИЕ ЛИМОНЫ <br /> <span className="text-white drop-shadow-sm">ВСЕГО ПО 120 С</span>
                    </h2>
                    <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm active:scale-95 transition-transform uppercase tracking-tighter">
                        Купить сейчас
                    </button>
                </div>
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/20 rounded-full blur-3xl"></div>
            </div>
        </div>
    )
}
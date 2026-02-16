'use client'
import { motion } from 'framer-motion'

const categories = [
    { id: 1, name: 'Все', icon: '🌈' },
    { id: 2, name: 'Фрукты', icon: '🍎' },
    { id: 3, name: 'Овощи', icon: '🥦' },
    { id: 4, name: 'Зелень', icon: '🌿' },
    { id: 5, name: 'Напитки', icon: '🥤' },
];

export default function CategoryChips() {
    return (
        <div className="flex overflow-x-auto py-4 px-4 gap-3 no-scrollbar active:cursor-grabbing">
            {categories.map((cat) => (
                <motion.button
                    key={cat.id}
                    whileTap={{ scale: 0.9 }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap font-black uppercase text-[10px] tracking-widest transition-all shadow-sm border-2 ${
                        cat.id === 1 
                        ? 'bg-yellow-400 border-yellow-400 text-yellow-900' 
                        : 'bg-white border-slate-100 text-slate-500'
                    }`}
                >
                    <span>{cat.icon}</span>
                    {cat.name}
                </motion.button>
            ))}
        </div>
    )
}
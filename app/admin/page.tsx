'use client'
import { useState } from 'react'
import { supabase } from '@/app/lib/supabase'
import { Camera, Package, Tag, Check, Loader2, ListPlus, Scale } from 'lucide-react'

export default function AdminPage() {
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('') // Yangi: Tavsif
    const [category, setCategory] = useState('фрукты')
    const [unit, setUnit] = useState('кг') // Yangi: kg yoki dona
    const [isPopular, setIsPopular] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [loading, setLoading] = useState(false)

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file) return alert('Выберите фото!')

        setLoading(true)
        try {
            const fileExt = file.name.split('.').pop()
            const fileName = `${Date.now()}.${fileExt}`
            const filePath = `limon/${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('products')
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('products')
                .getPublicUrl(filePath)

            const { error: dbError } = await supabase
                .from('products')
                .insert([{
                    title,
                    price: parseFloat(price),
                    description, // Bazaga ketadi
                    category,
                    is_popular: isPopular,
                    unit, // 'кг' yoki 'шт'
                    image_url: publicUrl
                }])

            if (dbError) throw dbError

            alert('Ура! Товар в магазине! 🍋')
            setTitle(''); setPrice(''); setDescription(''); setFile(null);
        } catch (error: any) {
            alert('Ошибка: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-xl mx-auto p-6 bg-white min-h-screen font-sans pb-20 text-slate-900">
            <div className="flex items-center gap-3 mb-8 border-b-8 border-yellow-400 pb-4">
                <Package className="text-slate-900" size={32} />
                <h1 className="text-3xl font-black uppercase italic tracking-tighter">Добавить Товар</h1>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-6">
                {/* Фото */}
                <div className="relative">
                    <input
                        type="file" accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="hidden" id="file-upload"
                    />
                    <label
                        htmlFor="file-upload"
                        className="flex flex-col items-center justify-center w-full h-56 bg-slate-100 rounded-[3rem] border-4 border-dashed border-slate-900 cursor-pointer hover:bg-yellow-50 transition-all overflow-hidden"
                    >
                        {file ? (
                            <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center">
                                <Camera size={48} className="text-slate-900 mx-auto mb-2" />
                                <span className="text-sm font-black text-slate-900 uppercase">Нажмите для фото</span>
                            </div>
                        )}
                    </label>
                </div>

                <div className="space-y-4">
                    {/* Название */}
                    <div>
                        <label className="text-xs font-black uppercase text-slate-900 ml-4 mb-2 block tracking-widest">Название</label>
                        <input
                            value={title} onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-5 bg-slate-50 rounded-3xl font-black text-slate-900 border-2 border-slate-200 focus:border-yellow-400 outline-none transition-all placeholder:text-slate-300"
                            placeholder="Напр: Свежие Лимоны" required
                        />
                    </div>

                    {/* Описание (Batafsil ma'lumot) */}
                    <div>
                        <label className="text-xs font-black uppercase text-slate-900 ml-4 mb-2 block tracking-widest">Описание (инфо)</label>
                        <textarea
                            value={description} onChange={(e) => setDescription(e.target.value)}
                            className="w-full p-5 bg-slate-50 rounded-3xl font-black text-slate-900 border-2 border-slate-200 focus:border-yellow-400 outline-none transition-all placeholder:text-slate-300 min-h-[100px]"
                            placeholder="Опишите товар (вкус, сорт, свежесть...)"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Цена */}
                        <div>
                            <label className="text-xs font-black uppercase text-slate-900 ml-4 mb-2 block tracking-widest">Цена (сом)</label>
                            <input
                                type="number" value={price} onChange={(e) => setPrice(e.target.value)}
                                className="w-full p-5 bg-slate-50 rounded-3xl font-black text-slate-900 border-2 border-slate-200 focus:border-yellow-400 outline-none"
                                placeholder="120" required
                            />
                        </div>
                        {/* Единица измерения */}
                        <div>
                            <label className="text-xs font-black uppercase text-slate-900 ml-4 mb-2 block tracking-widest">Единица (кг/шт)</label>
                            <select
                                value={unit} onChange={(e) => setUnit(e.target.value)}
                                className="w-full p-5 bg-slate-50 rounded-3xl font-black text-slate-900 border-2 border-slate-200 focus:border-yellow-400 outline-none appearance-none"
                            >
                                <option value="кг">Килограмм (кг)</option>
                                <option value="шт">Штук (шт)</option>
                            </select>
                        </div>
                    </div>

                    {/* Категория */}
                    <div>
                        <label className="text-xs font-black uppercase text-slate-900 ml-4 mb-2 block tracking-widest">Категория</label>
                        <select
                            value={category} onChange={(e) => setCategory(e.target.value)}
                            className="w-full p-5 bg-slate-50 rounded-3xl font-black text-slate-900 border-2 border-slate-200 focus:border-yellow-400 outline-none appearance-none"
                        >
                            <option value="фрукты">Фрукты 🍏</option>
                            <option value="овощи">Овощи 🥦</option>
                            <option value="напитки">Напитки 🥤</option>
                            <option value="хлеб">Хлеб 🥐</option>
                        </select>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setIsPopular(!isPopular)}
                    className={`w-full p-6 rounded-[2rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all border-4 ${isPopular ? 'bg-yellow-400 border-slate-900 text-slate-900 shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                >
                    {isPopular ? <Check size={24} strokeWidth={4} /> : <Tag size={24} />}
                    Популярный товар
                </button>

                <button
                    disabled={loading}
                    className="w-full bg-slate-900 text-white p-6 rounded-[2.5rem] font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 disabled:bg-slate-300 transition-all flex items-center justify-center gap-3 text-lg"
                >
                    {loading ? <Loader2 className="animate-spin" /> : 'ДОБАВИТЬ В МАГAZИН 🚀'}
                </button>
            </form>
        </div>
    )
}
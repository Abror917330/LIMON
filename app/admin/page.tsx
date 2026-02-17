'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { 
    Camera, Package, Tag, Check, Loader2, Trash2, 
    Edit2, Save, X, RefreshCw, Plus
} from 'lucide-react'

export default function AdminProductsPage() {
    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)

    const [editId, setEditId] = useState<number | null>(null)
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')
    const [salePrice, setSalePrice] = useState('')
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState('фрукты')
    const [unit, setUnit] = useState('кг')
    const [isPopular, setIsPopular] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [imageUrl, setImageUrl] = useState('')

    useEffect(() => { fetchProducts() }, [])

    const fetchProducts = async () => {
        setFetching(true)
        const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
        if (data) setProducts(data)
        setFetching(false)
    }

    const handleSaveProduct = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            let finalImageUrl = imageUrl
            if (file) {
                const fileName = `prod-${Date.now()}`
                const { error: upErr } = await supabase.storage.from('products').upload(`limon/${fileName}`, file)
                if (upErr) throw upErr
                finalImageUrl = supabase.storage.from('products').getPublicUrl(`limon/${fileName}`).data.publicUrl
            }
            if (!finalImageUrl) throw new Error('Выберите фото!')

            const pData = {
                title, price: parseFloat(price), sale_price: salePrice ? parseFloat(salePrice) : null,
                description, category, unit, is_popular: isPopular, image_url: finalImageUrl
            }

            if (editId) await supabase.from('products').update(pData).eq('id', editId)
            else await supabase.from('products').insert([pData])

            resetForm(); fetchProducts(); alert('Готово! 🍋')
        } catch (err: any) { alert(err.message) } finally { setLoading(false) }
    }

    const startEdit = (p: any) => {
        setEditId(p.id); setTitle(p.title); setPrice(p.price)
        setSalePrice(p.sale_price || ''); setDescription(p.description || '')
        setCategory(p.category); setUnit(p.unit); setIsPopular(p.is_popular)
        setImageUrl(p.image_url); setFile(null)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const resetForm = () => {
        setEditId(null); setTitle(''); setPrice(''); setSalePrice(''); setFile(null); setImageUrl('')
    }

    return (
        <div className="max-w-xl mx-auto p-4 bg-white min-h-screen pb-24 text-slate-900">
            
            {/* Header - To'q fon, oq matn */}
            <div className="flex items-center justify-between bg-slate-900 p-6 rounded-[2rem] mb-8 shadow-xl">
                <div className="flex items-center gap-3">
                    <Package className="text-yellow-400" size={30} />
                    <h1 className="text-2xl font-black text-white uppercase italic tracking-tighter">Товары</h1>
                </div>
                <button onClick={fetchProducts} className="bg-yellow-400 p-2 rounded-full text-slate-900 active:rotate-180 transition-all">
                    <RefreshCw size={20} className={fetching ? "animate-spin" : ""} />
                </button>
            </div>

            {/* Form Box - Aniq chegaralar va to'q matnlar */}
            <div className={`p-6 rounded-[2.5rem] border-[3px] transition-all mb-10 shadow-lg ${editId ? 'border-yellow-400 bg-yellow-50' : 'border-slate-900 bg-white'}`}>
                <form onSubmit={handleSaveProduct} className="space-y-6">
                    
                    {/* Image Area */}
                    <div className="relative">
                        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" id="prod-img" />
                        <label htmlFor="prod-img" className="flex flex-col items-center justify-center w-full h-56 bg-white rounded-[2rem] border-[3px] border-dashed border-slate-900 cursor-pointer overflow-hidden hover:bg-slate-50 transition-all">
                            {file ? (
                                <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" />
                            ) : imageUrl ? (
                                <img src={imageUrl} className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center">
                                    <Camera size={40} className="mx-auto mb-2 text-slate-900" />
                                    <p className="font-black uppercase text-xs">Нажмите для фото</p>
                                </div>
                            )}
                        </label>
                    </div>

                    {/* Inputs - Oppoq fon va to'q border */}
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-black uppercase mb-1 ml-2 block">Название товара</label>
                            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-4 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none focus:ring-4 focus:ring-yellow-400 text-slate-900 placeholder:text-slate-400" placeholder="Введите название..." required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-black uppercase mb-1 ml-2 block">Цена (сом)</label>
                                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full p-4 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none focus:ring-4 focus:ring-yellow-400" placeholder="150" required />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase mb-1 ml-2 block text-red-600">Скидка (сом)</label>
                                <input type="number" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} className="w-full p-4 bg-white rounded-2xl font-bold border-2 border-red-600 outline-none focus:ring-4 focus:ring-red-200 text-red-600" placeholder="120" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-black uppercase mb-1 ml-2 block">Категория</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-4 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none appearance-none cursor-pointer">
                                    <option value="фрукты">🍏 Фрукты</option>
                                    <option value="овощи">🥦 Овощи</option>
                                    <option value="напитки">🥤 Напитки</option>
                                    <option value="хлеб">🥐 Хлеб</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase mb-1 ml-2 block text-center">Ед. изм.</label>
                                <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full p-4 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none text-center">
                                    <option value="кг">кг</option>
                                    <option value="шт">шт</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button type="button" onClick={() => setIsPopular(!isPopular)} className={`flex-1 p-4 rounded-2xl font-black text-xs uppercase border-2 transition-all ${isPopular ? 'bg-yellow-400 border-slate-900' : 'bg-white border-slate-300 text-slate-400'}`}>
                            {isPopular ? '🔥 ХИТ' : 'Обычный'}
                        </button>
                        <button disabled={loading} className="flex-[2] bg-slate-900 text-white p-4 rounded-2xl font-black uppercase text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
                            {loading ? <Loader2 className="animate-spin" /> : editId ? 'Сохранить' : 'Добавить'}
                        </button>
                    </div>
                </form>
            </div>

            {/* List - Oq fonda aniq qora matnlar */}
            <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 pb-2 mb-4">Ваши товары</h3>
                {products.map((p) => (
                    <div key={p.id} className="bg-white p-4 rounded-3xl flex items-center gap-4 border-2 border-slate-100 shadow-sm hover:border-slate-900 transition-all">
                        <img src={p.image_url} className="w-20 h-20 object-cover rounded-2xl border border-slate-200" />
                        <div className="flex-1">
                            <h4 className="font-black text-slate-900 text-base uppercase leading-tight italic">{p.title}</h4>
                            <div className="flex items-center gap-2 mt-1">
                                {p.sale_price ? (
                                    <>
                                        <span className="text-red-600 font-black text-lg">{p.sale_price} с</span>
                                        <span className="text-slate-400 text-xs font-bold line-through">{p.price} с</span>
                                    </>
                                ) : (
                                    <span className="text-slate-900 font-black text-lg">{p.price} с</span>
                                )}
                                <span className="text-xs font-bold text-slate-500 italic">/ {p.unit}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button onClick={() => startEdit(p)} className="p-3 bg-slate-900 text-yellow-400 rounded-xl shadow-md"><Edit2 size={16}/></button>
                            <button onClick={async () => { if(confirm('Удалить?')) { await supabase.from('products').delete().eq('id', p.id); fetchProducts() } }} className="p-3 bg-red-600 text-white rounded-xl shadow-md"><Trash2 size={16}/></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
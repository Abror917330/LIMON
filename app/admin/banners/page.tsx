'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { 
    ImageIcon, Plus, Trash2, RefreshCw, 
    Loader2, Monitor, Megaphone, Type, AlignLeft, Link as LinkIcon 
} from 'lucide-react'

export default function AdminBannersPage() {
    const [banners, setBanners] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)

    // Состояния формы
    const [file, setFile] = useState<File | null>(null)
    const [type, setType] = useState<'main' | 'promo'>('main')
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [linkTo, setLinkTo] = useState('фрукты')

    useEffect(() => { fetchBanners() }, [])

    const fetchBanners = async () => {
        setFetching(true)
        const { data } = await supabase.from('banners').select('*').order('created_at', { ascending: false })
        if (data) setBanners(data)
        setFetching(false)
    }

    const handleUploadBanner = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file) return alert('Выберите фото!')

        setLoading(true)
        try {
            const fileName = `banner-${Date.now()}`
            const { error: upErr } = await supabase.storage.from('products').upload(`banners/${fileName}`, file)
            if (upErr) throw upErr

            const { data } = supabase.storage.from('products').getPublicUrl(`banners/${fileName}`)

            const { error: dbError } = await supabase
                .from('banners')
                .insert([{ 
                    image_url: data.publicUrl, 
                    type, 
                    title, 
                    description, 
                    link_to: linkTo 
                }])

            if (dbError) throw dbError

            setFile(null); setTitle(''); setDescription('');
            fetchBanners(); alert('Баннер готов! 🔥')
        } catch (err: any) { alert(err.message) } finally { setLoading(false) }
    }

    return (
        <div className="max-w-xl mx-auto p-4 bg-white min-h-screen pb-24 text-slate-900">
            
            {/* Заголовок */}
            <div className="flex items-center justify-between bg-slate-900 p-6 rounded-[2rem] mb-8 shadow-xl border-b-4 border-yellow-400">
                <div className="flex items-center gap-3 text-white">
                    <ImageIcon className="text-yellow-400" size={28} />
                    <h1 className="text-2xl font-black uppercase italic tracking-tighter">Управление Баннерами</h1>
                </div>
                <button onClick={fetchBanners} className="bg-white p-2 rounded-full text-slate-900 hover:rotate-180 transition-all duration-500">
                    <RefreshCw size={20} className={fetching ? "animate-spin" : ""} />
                </button>
            </div>

            {/* Форма загрузки */}
            <div className="p-6 rounded-[2.5rem] border-[3px] border-slate-900 bg-white mb-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
                <form onSubmit={handleUploadBanner} className="space-y-5">
                    
                    {/* Превью картинки */}
                    <div className="relative">
                        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" id="banner-img" />
                        <label htmlFor="banner-img" className="flex flex-col items-center justify-center w-full h-44 bg-slate-50 rounded-[2rem] border-2 border-slate-900 cursor-pointer overflow-hidden group">
                            {file ? (
                                <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center group-hover:scale-110 transition-transform">
                                    <Plus size={40} className="mx-auto mb-2 text-slate-900" />
                                    <p className="font-black uppercase text-xs">Загрузить картинку</p>
                                </div>
                            )}
                        </label>
                    </div>

                    {/* Поля для текста */}
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-black uppercase mb-1 ml-2 block">Заголовок баннера</label>
                            <div className="relative">
                                <Type className="absolute left-4 top-4 text-slate-400" size={18} />
                                <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-4 pl-12 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none focus:ring-4 focus:ring-yellow-400 text-slate-900" placeholder="Напр: Самые сочные фрукты!" required />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-black uppercase mb-1 ml-2 block">Описание/Акция</label>
                            <div className="relative">
                                <AlignLeft className="absolute left-4 top-4 text-slate-400" size={18} />
                                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-4 pl-12 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none min-h-[80px]" placeholder="Напр: Скидки до 50% на все цитрусовые только сегодня" />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-black uppercase mb-1 ml-2 block">Куда ведет кнопка?</label>
                            <div className="relative">
                                <LinkIcon className="absolute left-4 top-4 text-slate-400" size={18} />
                                <select value={linkTo} onChange={(e) => setLinkTo(e.target.value)} className="w-full p-4 pl-12 bg-white rounded-2xl font-bold border-2 border-slate-900 outline-none appearance-none">
                                    <option value="фрукты">К разделу: Фрукты</option>
                                    <option value="овощи">К разделу: Овощи</option>
                                    <option value="напитки">К разделу: Напитки</option>
                                    <option value="хлеб">К разделу: Выпечка</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Тип баннера */}
                    <div className="grid grid-cols-2 gap-3">
                        <button type="button" onClick={() => setType('main')} className={`p-4 rounded-2xl font-black text-xs uppercase border-2 transition-all ${type === 'main' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-400 border-slate-200'}`}>
                            <Monitor className="inline mr-2" size={16}/> Главный
                        </button>
                        <button type="button" onClick={() => setType('promo')} className={`p-4 rounded-2xl font-black text-xs uppercase border-2 transition-all ${type === 'promo' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-400 border-slate-200'}`}>
                            <Megaphone className="inline mr-2" size={16}/> Промо
                        </button>
                    </div>

                    <button disabled={loading} className="w-full bg-yellow-400 text-slate-900 p-5 rounded-3xl font-black uppercase tracking-widest border-2 border-slate-900 shadow-lg active:scale-95 disabled:bg-slate-200">
                        {loading ? <Loader2 className="animate-spin mx-auto" /> : 'СОХРАНИТЬ БАННЕР 🚀'}
                    </button>
                </form>
            </div>

            {/* Список активных баннеров */}
            <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest border-b-2 border-slate-900 pb-2">Активные баннеры</h3>
                {banners.map((b) => (
                    <div key={b.id} className="bg-white border-2 border-slate-900 rounded-[2rem] overflow-hidden shadow-sm group hover:shadow-md transition-all">
                        <div className="relative h-44">
                            <img src={b.image_url} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                                <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase ${b.type === 'main' ? 'bg-blue-600 text-white' : 'bg-red-600 text-white'}`}>
                                    {b.type === 'main' ? 'Главный' : 'Промо'}
                                </span>
                                <h3 className="text-white font-black uppercase italic text-lg leading-none mb-1">{b.title}</h3>
                                <p className="text-white/70 text-[10px] line-clamp-2 italic">{b.description}</p>
                            </div>
                            <button onClick={async () => { if(confirm('Удалить этот баннер?')) { await supabase.from('banners').delete().eq('id', b.id); fetchBanners() } }} className="absolute top-3 right-3 bg-white text-red-600 p-2 rounded-xl shadow-xl hover:bg-red-600 hover:text-white transition-colors">
                                <Trash2 size={20} />
                            </button>
                        </div>
                        <div className="p-3 bg-slate-100 flex justify-between items-center px-6">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-[10px] font-black uppercase">Ссылка: {b.link_to}</span>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400">ID: {b.id}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
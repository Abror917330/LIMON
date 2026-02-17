import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface CartItem {
  id: string;
  title: string;
  amount: number;
  unit: string;
  totalPrice: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      
      addItem: (newItem) => set((state) => {
        const existingItem = state.items.find(item => item.id === newItem.id);
        
        if (existingItem) {
          // Agar mahsulot savatda bo'lsa, sonini va narxini yangilaymiz
          return {
            items: state.items.map(item => 
              item.id === newItem.id 
                ? { ...item, amount: item.amount + newItem.amount, totalPrice: item.totalPrice + newItem.totalPrice }
                : item
            )
          };
        }
        // Agar yangi mahsulot bo'lsa, ro'yxatga qo'shamiz
        return { items: [...state.items, newItem] };
      }),

      removeItem: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id)
      })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage', // localStorage dagi kalit nomi
      storage: createJSONStorage(() => localStorage), // Ma'lumot brauzerda qoladi
    }
  )
)
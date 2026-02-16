import { create } from 'zustand';

interface CartItem {
    id: string;
    title: string;
    amount: number;
    unit: string;
    totalPrice: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
    items: [],

    addItem: (newItem) => set((state) => {
        // Agar mahsulot savatda bo'lsa, uni yangilaymiz, bo'lmasa qo'shamiz
        const existingItemIndex = state.items.findIndex((item) => item.id === newItem.id);

        if (existingItemIndex !== -1) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex] = newItem;
            return { items: updatedItems };
        }

        return { items: [...state.items, newItem] };
    }),

    removeItem: (id) => set((state) => ({
        items: state.items.filter((item) => item.id !== id)
    })),

    clearCart: () => set({ items: [] }),
}));
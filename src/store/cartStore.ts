import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Cart } from "@/types";

interface CartStore extends Cart {
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  updateTotals: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      totalPrice: 0,
      totalItems: 0,

      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find(
            (i) => i.designId === item.designId && i.size === item.size
          );

          let updatedItems;
          if (existingItem) {
            updatedItems = state.items.map((i) =>
              i.id === existingItem.id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            );
          } else {
            updatedItems = [...state.items, item];
          }

          const totalPrice = updatedItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          const totalItems = updatedItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return {
            items: updatedItems,
            totalPrice,
            totalItems,
          };
        }),

      removeItem: (id) =>
        set((state) => {
          const updatedItems = state.items.filter((i) => i.id !== id);
          const totalPrice = updatedItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          const totalItems = updatedItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return {
            items: updatedItems,
            totalPrice,
            totalItems,
          };
        }),

      updateItem: (id, updates) =>
        set((state) => {
          const updatedItems = state.items.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          );

          const totalPrice = updatedItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          const totalItems = updatedItems.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return {
            items: updatedItems,
            totalPrice,
            totalItems,
          };
        }),

      clearCart: () =>
        set({
          items: [],
          totalPrice: 0,
          totalItems: 0,
        }),

      updateTotals: () =>
        set((state) => ({
          totalPrice: state.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          ),
          totalItems: state.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          ),
        })),
    }),
    {
      name: "cart-store",
    }
  )
);

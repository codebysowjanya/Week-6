import { create } from "zustand";
const useCartStore = create((set, get) => ({
  cart: [],
  addToCart: (product) =>
    set((state) => ({
      cart: [...state.cart, { ...product, quantity: 1 }],
    })),
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter(
        (item) => item.id !== id
      ),
    })),
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, parseInt(quantity) || 1) }
          : item
      ),
    })),
  totalPrice: () => {
    const { cart } = get();
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
  clearCart: () => set({ cart: [] }),
}));
export default useCartStore;
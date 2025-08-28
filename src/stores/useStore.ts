import { create } from 'zustand'

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

interface CartItem extends Product {
  quantity: number
}

interface StoreState {
  searchQuery: string
  selectedCategory: string
  cart: CartItem[]
  setSearchQuery: (query: string) => void
  setSelectedCategory: (category: string) => void
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  getCartTotal: () => number
  getCartItemCount: () => number
}

export const useStore = create<StoreState>((set, get) => ({
  searchQuery: '',
  selectedCategory: '',
  cart: [],

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),

  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id)
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] }
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      ),
    })),

  getCartTotal: () => {
    const state = get()
    return state.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  },

  getCartItemCount: () => {
    const state = get()
    return state.cart.reduce((count, item) => count + item.quantity, 0)
  },
}))
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: []
  }),
  getters: {
    cartItemsCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    cartTotal: (state) => {
      return state.items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
    },
    isInCart: (state) => (productId) => {
      return state.items.some((item) => item.id === productId)
    },
    getCartItem: (state) => (productId) => {
      return state.items.find((item) => item.id === productId)
    }
  },
  actions: {
    addToCart(product) {
      const existingItem = this.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }
    },

    removeFromCart(productId) {
      const index = this.items.findIndex((item) => item.id === productId)
      if (index !== -1) {
        this.items.splice(index, 1)
      }
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          item.quantity = quantity
        }
      }
    },

    incrementQuantity(productId) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        item.quantity++
      }
    },

    decrementQuantity(productId) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        if (item.quantity > 1) {
          item.quantity--
        } else {
          this.removeFromCart(productId)
        }
      }
    },

    clearCart() {
      this.items = []
    }
  },
  persist: true
})
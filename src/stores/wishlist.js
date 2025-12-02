import { defineStore } from 'pinia'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: []
  }),
  getters: {
    wishlistCount: (state) => state.items.length,
    
    isInWishlist: (state) => (productId) => {
      return state.items.some((item) => item.id === productId)
    },
    
    wishlistItems: (state) => state.items
  },
  actions: {
    addToWishlist(product) {
      const exists = this.items.find((item) => item.id === product.id)
      
      if (!exists) {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          addedAt: new Date().toISOString()
        })
        return { success: true, message: 'Added to wishlist!' }
      } else {
        return { success: false, message: 'Already in wishlist!' }
      }
    },

    removeFromWishlist(productId) {
      const index = this.items.findIndex((item) => item.id === productId)
      if (index !== -1) {
        this.items.splice(index, 1)
        return { success: true, message: 'Removed from wishlist!' }
      }
      return { success: false, message: 'Item not found!' }
    },

    toggleWishlist(product) {
      if (this.isInWishlist(product.id)) {
        return this.removeFromWishlist(product.id)
      } else {
        return this.addToWishlist(product)
      }
    },

    clearWishlist() {
      this.items = []
    },

    moveToCart(productId, cartStore) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        cartStore.addToCart(item)
        this.removeFromWishlist(productId)
        return { success: true, message: 'Moved to cart!' }
      }
      return { success: false, message: 'Item not found!' }
    }
  },
  persist: true
})
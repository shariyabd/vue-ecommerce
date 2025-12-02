import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    product: null,
    loading: false,
    error: null
  }),
  getters: {
    getProductById: (state) => (id) => {
      return state.products.find((product) => product.id === parseInt(id))
    },
    productsCount: (state) => state.products.length
  },
  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        const data = await response.json()
        this.products = data
      } catch (error) {
        this.error = error.message
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchProduct(id) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!response.ok) {
          throw new Error('Failed to fetch product')
        }
        const data = await response.json()
        this.product = data
      } catch (error) {
        this.error = error.message
        console.error('Error fetching product:', error)
      } finally {
        this.loading = false
      }
    },

    clearProduct() {
      this.product = null
    }
  }
})
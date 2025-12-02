import { defineStore } from 'pinia'

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [],
    currentOrder: null
  }),

  getters: {
    // Add this getter that Profile.vue needs
    recentOrders: (state) => {
      return state.orders.slice(0, 3) // Return last 3 orders
    },
    
    orderById: (state) => (id) => {
      return state.orders.find(order => order.id === id)
    },

    totalOrders: (state) => state.orders.length,

    totalSpent: (state) => {
      return state.orders
        .filter(order => order.status !== 'cancelled')
        .reduce((sum, order) => sum + parseFloat(order.total || 0), 0)
        .toFixed(2)
    },

    pendingOrders: (state) => {
      return state.orders.filter(order => 
        order.status === 'pending' || order.status === 'processing'
      ).length
    },

    completedOrders: (state) => {
      return state.orders.filter(order => 
        order.status === 'delivered'
      ).length
    }
  },

  actions: {
    createOrder(orderData) {
      const order = {
        id: 'ORD' + Date.now(),
        orderNumber: 'ORD' + Date.now(),
        date: new Date().toISOString(),
        createdAt: new Date().toISOString(), // Add this field
        items: orderData.items,
        // Convert all numeric values to actual numbers, not strings
        subtotal: parseFloat(orderData.subtotal) || 0,
        shipping: parseFloat(orderData.shipping) || 0,
        tax: parseFloat(orderData.tax) || 0,
        total: parseFloat(orderData.total) || 0,
        shippingInfo: orderData.shippingInfo,
        paymentMethod: orderData.paymentMethod,
        status: 'pending',
        statusHistory: [
          {
            status: 'pending',
            date: new Date().toISOString(),
            message: 'Order placed successfully'
          }
        ]
      }

      this.orders.unshift(order)
      this.currentOrder = order
      
      // Save to localStorage
      this.saveToLocalStorage()
      
      return order
    },

    updateOrderStatus(orderId, newStatus) {
      const order = this.orders.find(o => o.id === orderId)
      if (order) {
        order.status = newStatus
        order.statusHistory.push({
          status: newStatus,
          date: new Date().toISOString(),
          message: `Order ${newStatus}`
        })
        this.saveToLocalStorage()
        return { success: true, message: `Order ${newStatus} successfully` }
      }
      return { success: false, message: 'Order not found' }
    },

    cancelOrder(orderId) {
      return this.updateOrderStatus(orderId, 'cancelled')
    },

    saveToLocalStorage() {
      try {
        localStorage.setItem('orders', JSON.stringify(this.orders))
      } catch (error) {
        console.error('Failed to save orders to localStorage:', error)
      }
    },

    loadFromLocalStorage() {
      try {
        const stored = localStorage.getItem('orders')
        if (stored) {
          this.orders = JSON.parse(stored)
        }
      } catch (error) {
        console.error('Failed to load orders from localStorage:', error)
      }
    },

    clearOrders() {
      this.orders = []
      this.currentOrder = null
      localStorage.removeItem('orders')
    }
  }
})
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    loading: false,
    error: null
  }),
  getters: {
    isLoggedIn: (state) => !!state.user,
    userName: (state) => state.user?.name || 'Guest',
    userEmail: (state) => state.user?.email || ''
  },
  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null

      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // In a real app, you would make an API call here
        // For demo purposes, we accept any email/password
        if (!credentials.email || !credentials.password) {
          throw new Error('Email and password are required')
        }

        if (credentials.password.length < 6) {
          throw new Error('Password must be at least 6 characters')
        }

        // Mock user data
        const user = {
          id: Date.now(),
          name: credentials.email.split('@')[0],
          email: credentials.email,
          avatar: `https://ui-avatars.com/api/?name=${credentials.email.split('@')[0]}&background=42b983&color=fff`,
          createdAt: new Date().toISOString()
        }

        this.user = user
        return { success: true, user }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      this.error = null

      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Basic validation
        if (!userData.name || !userData.email || !userData.password) {
          throw new Error('All fields are required')
        }

        if (userData.password.length < 6) {
          throw new Error('Password must be at least 6 characters')
        }

        if (userData.password !== userData.confirmPassword) {
          throw new Error('Passwords do not match')
        }

        // Mock user data
        const user = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=42b983&color=fff`,
          createdAt: new Date().toISOString()
        }

        this.user = user
        return { success: true, user }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    setUser(user) {
      this.user = user
    },

    updateProfile(updates) {
      if (this.user) {
        this.user = {
          ...this.user,
          ...updates,
          avatar: `https://ui-avatars.com/api/?name=${updates.name || this.user.name}&background=42b983&color=fff`
        }
      }
    },

    logout() {
      this.user = null
      this.error = null
    },

    clearError() {
      this.error = null
    }
  },
  persist: true
})
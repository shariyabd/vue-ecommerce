<template>
  <nav class="navbar">
    <div class="navbar-container">
      <router-link to="/" class="navbar-brand">
        <span class="brand-icon">🛍️</span>
        <span class="brand-text">Vue Store</span>
      </router-link>

      <button class="navbar-toggler" @click="toggleMenu" aria-label="Toggle navigation">
        <span class="toggler-icon" :class="{ open: isMenuOpen }"></span>
      </button>

      <div class="navbar-menu" :class="{ active: isMenuOpen }">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link to="/" class="nav-link" @click="closeMenu">
              <span class="nav-icon">🏠</span>
              <span class="nav-text">Home</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/products" class="nav-link" @click="closeMenu">
              <span class="nav-icon">📦</span>
              <span class="nav-text">Products</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/wishlist" class="nav-link wishlist-link" @click="closeMenu">
              <span class="nav-icon">❤️</span>
              <span class="nav-text">Wishlist</span>
              <span v-if="wishlistCount > 0" class="wishlist-badge">
                {{ wishlistCount }}
              </span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/cart" class="nav-link cart-link" @click="closeMenu">
              <span class="nav-icon">🛒</span>
              <span class="nav-text">Cart</span>
              <span v-if="cartItemsCount > 0" class="cart-badge">
                {{ cartItemsCount }}
              </span>
            </router-link>
          </li>
          
          <li class="nav-divider"></li>
          
          <li v-if="isLoggedIn" class="nav-item">
            <router-link to="/profile" class="nav-link" @click="closeMenu">
              <span class="nav-icon">👤</span>
              <span class="nav-text">Profile</span>
            </router-link>
          </li>
          <li v-if="isLoggedIn" class="nav-item">
            <router-link to="/dashboard" class="nav-link" @click="closeMenu">
              <span class="nav-icon">📊</span>
              <span class="nav-text">Dashboard</span>
            </router-link>
          </li>
          <li v-if="!isLoggedIn" class="nav-item">
            <router-link to="/login" class="nav-link nav-link-login" @click="closeMenu">
              <span class="nav-icon">🔐</span>
              <span class="nav-text">Login</span>
            </router-link>
          </li>
          <li v-if="!isLoggedIn" class="nav-item">
            <router-link to="/register" class="nav-link nav-link-register" @click="closeMenu">
              <span class="nav-icon">✨</span>
              <span class="nav-text">Register</span>
            </router-link>
          </li>
          <li v-if="isLoggedIn" class="nav-item">
            <button @click="handleLogout" class="nav-link nav-link-logout">
              <span class="nav-icon">🚪</span>
              <span class="nav-text">Logout</span>
            </button>
          </li>
        </ul>
      </div>

      <!-- Overlay for mobile -->
      <div class="navbar-overlay" :class="{ active: isMenuOpen }" @click="closeMenu"></div>
    </div>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { useWishlistStore } from '@/stores/wishlist'

export default {
  name: 'Navbar',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()
    const userStore = useUserStore()
    const wishlistStore = useWishlistStore()
    const isMenuOpen = ref(false)

    const toggleMenu = () => {
      isMenuOpen.value = !isMenuOpen.value
      if (isMenuOpen.value) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }

    const closeMenu = () => {
      isMenuOpen.value = false
      document.body.style.overflow = ''
    }

    const handleLogout = () => {
      if (confirm('Are you sure you want to logout?')) {
        userStore.logout()
        closeMenu()
        router.push('/')
      }
    }

    return {
      cartItemsCount: computed(() => cartStore.cartItemsCount),
      wishlistCount: computed(() => wishlistStore.wishlistCount),
      isLoggedIn: computed(() => userStore.isLoggedIn),
      isMenuOpen,
      toggleMenu,
      closeMenu,
      handleLogout
    }
  }
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  position: relative;
}

/* Brand */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 800;
  color: #2c3e50;
  transition: all 0.3s ease;
  z-index: 1001;
}

.brand-icon {
  font-size: 2rem;
}

.brand-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

/* Toggler Button */
.navbar-toggler {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
  position: relative;
}

.toggler-icon {
  width: 25px;
  height: 2px;
  background: #2c3e50;
  position: relative;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.toggler-icon::before,
.toggler-icon::after {
  content: '';
  position: absolute;
  width: 25px;
  height: 2px;
  background: #2c3e50;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.toggler-icon::before {
  top: -8px;
}

.toggler-icon::after {
  bottom: -8px;
}

.toggler-icon.open {
  background: transparent;
}

.toggler-icon.open::before {
  transform: rotate(45deg);
  top: 0;
}

.toggler-icon.open::after {
  transform: rotate(-45deg);
  bottom: 0;
}

/* Menu */
.navbar-menu {
  display: flex;
  align-items: center;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-divider {
  width: 1px;
  height: 30px;
  background: #e9ecef;
  margin: 0 0.5rem;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  color: #495057;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  cursor: pointer;
  background: none;
  border: none;
  white-space: nowrap;
}

.nav-icon {
  font-size: 1.25rem;
}

.nav-link:hover {
  background: #f8f9fa;
  color: #667eea;
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav-link.router-link-active .nav-icon {
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* Cart Badge */
.cart-link {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: 0;
  right: 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  min-width: 22px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(245, 87, 108, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

/* Wishlist Badge */
.wishlist-link {
  position: relative;
}

.wishlist-badge {
  position: absolute;
  top: 0;
  right: 0;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  min-width: 22px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(245, 87, 108, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

/* Login/Register Links */
.nav-link-login {
  color: #667eea;
}

.nav-link-login:hover {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
}

.nav-link-register {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav-link-register:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.nav-link-logout {
  color: #dc3545;
}

.nav-link-logout:hover {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
}

/* Overlay */
.navbar-overlay {
  display: none;
}

/* Responsive Design */
@media (max-width: 992px) {
  .navbar-container {
    padding: 0 1.5rem;
  }

  .navbar-toggler {
    display: flex;
  }

  .navbar-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 320px;
    max-width: 85%;
    height: 100vh;
    background: white;
    box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
    transition: right 0.3s ease;
    z-index: 1000;
    padding: 80px 0 2rem;
    overflow-y: auto;
  }

  .navbar-menu.active {
    right: 0;
  }

  .navbar-nav {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    width: 100%;
    padding: 0 1.5rem;
  }

  .nav-divider {
    width: 100%;
    height: 1px;
    margin: 1rem 0;
  }

  .nav-item {
    width: 100%;
  }

  .nav-link {
    width: 100%;
    padding: 1rem 1.25rem;
    border-radius: 12px;
    margin-bottom: 0.5rem;
  }

  .nav-link:hover {
    transform: translateX(5px);
  }

  .cart-badge,
  .wishlist-badge {
    top: 0.5rem;
    right: 1rem;
  }

  .navbar-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
  }

  .navbar-overlay.active {
    opacity: 1;
    visibility: visible;
  }

  .navbar-menu::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
}

@media (max-width: 576px) {
  .navbar-container {
    padding: 0 1rem;
    height: 60px;
  }

  .navbar-brand {
    font-size: 1.25rem;
  }

  .brand-icon {
    font-size: 1.75rem;
  }

  .navbar-menu {
    width: 280px;
  }

  .nav-link {
    font-size: 0.9rem;
  }

  .nav-icon {
    font-size: 1.1rem;
  }
}

@media (max-width: 380px) {
  .nav-icon {
    display: none;
  }

  .navbar-menu {
    width: 100%;
    max-width: 100%;
  }
}
</style>
<template>
  <div class="wishlist">
    <div class="wishlist-header">
      <h1 class="wishlist-title">
        <span class="title-icon">❤️</span>
        My Wishlist
      </h1>
      <p class="wishlist-subtitle">{{ wishlistCount }} item(s) saved for later</p>
    </div>

    <!-- Empty Wishlist -->
    <div v-if="wishlistItems.length === 0" class="empty-wishlist">
      <div class="empty-icon">💔</div>
      <h2>Your wishlist is empty</h2>
      <p>Start adding products you love!</p>
      <router-link to="/products" class="btn btn-primary btn-large">
        Browse Products
      </router-link>
    </div>

    <!-- Wishlist Items -->
    <div v-else class="wishlist-content">
      <div class="wishlist-actions-bar">
        <button @click="confirmClearWishlist" class="btn btn-outline">
          <span class="btn-icon">🗑️</span>
          Clear Wishlist
        </button>
        <button @click="moveAllToCart" class="btn btn-secondary">
          <span class="btn-icon">🛒</span>
          Add All to Cart
        </button>
      </div>

      <div class="wishlist-grid">
        <div v-for="item in wishlistItems" :key="item.id" class="wishlist-card">
          <button @click="removeFromWishlist(item.id)" class="remove-btn" title="Remove from wishlist">
            ✕
          </button>

          <div class="wishlist-badge">
            <span class="badge-icon">❤️</span>
          </div>

          <router-link :to="`/products/${item.id}`" class="card-image-link">
            <div class="card-image">
              <img :src="item.image" :alt="item.title" />
            </div>
          </router-link>

          <div class="card-content">
            <span class="card-category">{{ item.category }}</span>
            <router-link :to="`/products/${item.id}`" class="card-title-link">
              <h3 class="card-title">{{ truncateTitle(item.title, 60) }}</h3>
            </router-link>
            
            <div class="card-rating">
              <span class="stars">
                <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= Math.round(item.rating?.rate || 0) }">
                  ★
                </span>
              </span>
              <span class="rating-value">{{ item.rating?.rate || 'N/A' }}</span>
            </div>

            <div class="card-footer">
              <div class="card-price">
                <span class="price">${{ item.price }}</span>
              </div>
              <div class="card-actions">
                <button @click="moveToCart(item.id)" class="btn btn-cart" title="Add to cart">
                  <span class="btn-icon">🛒</span>
                  Add to Cart
                </button>
                <router-link :to="`/products/${item.id}`" class="btn btn-view">
                  View
                </router-link>
              </div>
            </div>

            <div class="added-date">
              <span class="date-icon">📅</span>
              Added {{ formatDate(item.addedAt) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <transition name="toast">
      <div v-if="showToast" class="toast-notification" :class="toastType">
        <span class="toast-icon">{{ toastIcon }}</span>
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useWishlistStore } from '@/stores/wishlist'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'Wishlist',
  setup() {
    const router = useRouter()
    const wishlistStore = useWishlistStore()
    const cartStore = useCartStore()

    const showToast = ref(false)
    const toastMessage = ref('')
    const toastType = ref('success')
    const toastIcon = ref('✓')

    const wishlistItems = computed(() => wishlistStore.wishlistItems)
    const wishlistCount = computed(() => wishlistStore.wishlistCount)

    const showToastNotification = (message, type = 'success') => {
      toastMessage.value = message
      toastType.value = type
      toastIcon.value = type === 'success' ? '✓' : 'ℹ️'
      showToast.value = true

      setTimeout(() => {
        showToast.value = false
      }, 3000)
    }

    const removeFromWishlist = (productId) => {
      if (confirm('Remove this item from wishlist?')) {
        const result = wishlistStore.removeFromWishlist(productId)
        showToastNotification(result.message, result.success ? 'success' : 'info')
      }
    }

    const moveToCart = (productId) => {
      const result = wishlistStore.moveToCart(productId, cartStore)
      showToastNotification(result.message, result.success ? 'success' : 'info')
    }

    const moveAllToCart = () => {
      if (confirm(`Add all ${wishlistCount.value} items to cart?`)) {
        const items = [...wishlistItems.value]
        items.forEach(item => {
          cartStore.addToCart(item)
        })
        wishlistStore.clearWishlist()
        showToastNotification(`${items.length} items added to cart!`, 'success')
      }
    }

    const confirmClearWishlist = () => {
      if (confirm('Are you sure you want to clear your entire wishlist?')) {
        wishlistStore.clearWishlist()
        showToastNotification('Wishlist cleared!', 'info')
      }
    }

    const truncateTitle = (title, length) => {
      return title.length > length ? title.substring(0, length) + '...' : title
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      const now = new Date()
      const diffTime = Math.abs(now - date)
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays === 0) return 'Today'
      if (diffDays === 1) return 'Yesterday'
      if (diffDays < 7) return `${diffDays} days ago`
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
      return date.toLocaleDateString()
    }

    return {
      wishlistItems,
      wishlistCount,
      showToast,
      toastMessage,
      toastType,
      toastIcon,
      removeFromWishlist,
      moveToCart,
      moveAllToCart,
      confirmClearWishlist,
      truncateTitle,
      formatDate
    }
  }
}
</script>

<style scoped>
.wishlist {
  padding: 2rem 0 4rem;
  max-width: 1400px;
  margin: 0 auto;
}

/* Header */
.wishlist-header {
  text-align: center;
  margin-bottom: 3rem;
}

.wishlist-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.title-icon {
  font-size: 3rem;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  10%, 30% {
    transform: scale(1.1);
  }
  20% {
    transform: scale(1);
  }
}

.wishlist-subtitle {
  color: #6c757d;
  font-size: 1.1rem;
}

/* Empty Wishlist */
.empty-wishlist {
  text-align: center;
  padding: 5rem 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.empty-icon {
  font-size: 6rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.empty-wishlist h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.empty-wishlist p {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

/* Actions Bar */
.wishlist-actions-bar {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-bottom: 2rem;
}

/* Wishlist Grid */
.wishlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.wishlist-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.wishlist-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.remove-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  background: white;
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  color: #dc3545;
  cursor: pointer;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.remove-btn:hover {
  background: #dc3545;
  color: white;
  transform: rotate(90deg) scale(1.1);
}

.wishlist-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 1.25rem;
  z-index: 1;
  box-shadow: 0 4px 12px rgba(245, 87, 108, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.card-image-link {
  display: block;
}

.card-image {
  height: 280px;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  transition: all 0.3s ease;
}

.wishlist-card:hover .card-image {
  background: #e9ecef;
}

.card-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.wishlist-card:hover .card-image img {
  transform: scale(1.05);
}

.card-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-category {
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  width: fit-content;
}

.card-title-link {
  text-decoration: none;
  color: inherit;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  min-height: 2.5em;
  line-height: 1.3;
  transition: color 0.3s ease;
}

.card-title-link:hover .card-title {
  color: #667eea;
}

.card-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stars {
  display: flex;
  gap: 0.125rem;
}

.star {
  color: #dee2e6;
  font-size: 1rem;
}

.star.filled {
  color: #ffc107;
}

.rating-value {
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
}

.card-footer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #e9ecef;
}

.card-price .price {
  font-size: 2rem;
  font-weight: 800;
  color: #42b983;
}

.card-actions {
  display: flex;
  gap: 0.75rem;
}

.added-date {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c757d;
  font-size: 0.875rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e9ecef;
}

.date-icon {
  font-size: 1rem;
}

/* Buttons */
.btn {
  padding: 0.75rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
}

.btn-large {
  padding: 1.25rem 2.5rem;
  font-size: 1.1rem;
}

.btn-icon {
  font-size: 1.1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.btn-secondary {
  background: #42b983;
  color: white;
}

.btn-secondary:hover {
  background: #359268;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 185, 131, 0.3);
}

.btn-outline {
  background: white;
  color: #dc3545;
  border: 2px solid #dc3545;
}

.btn-outline:hover {
  background: #dc3545;
  color: white;
}

.btn-cart {
  flex: 2;
  background: #42b983;
  color: white;
}

.btn-cart:hover {
  background: #359268;
  transform: translateY(-2px);
}

.btn-view {
  flex: 1;
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-view:hover {
  background: #667eea;
  color: white;
}

/* Toast Notification */
.toast-notification {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #42b983;
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  z-index: 1000;
}

.toast-notification.info {
  background: #667eea;
}

.toast-icon {
  font-size: 1.5rem;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  transform: translateY(100px);
  opacity: 0;
}

.toast-leave-to {
  transform: translateY(100px);
  opacity: 0;
}

/* Responsive Design */
@media (max-width: 992px) {
  .wishlist-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .wishlist-actions-bar {
    flex-direction: column;
  }

  .wishlist-actions-bar .btn {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .wishlist {
    padding: 1rem 0 3rem;
  }

  .wishlist-title {
    font-size: 2rem;
  }

  .title-icon {
    font-size: 2.5rem;
  }

  .wishlist-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .card-image {
    height: 220px;
  }

  .toast-notification {
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
}

@media (max-width: 576px) {
  .card-actions {
    flex-direction: column;
  }

  .btn-cart,
  .btn-view {
    width: 100%;
  }
}
</style>
<template>
  <div class="product-card">
    <button 
      @click.prevent="toggleWishlist" 
      class="wishlist-btn"
      :class="{ active: isInWishlist }"
      title="Add to wishlist"
    >
      {{ isInWishlist ? '❤️' : '🤍' }}
    </button>

    <router-link :to="`/products/${product.id}`" class="card-link">
      <div class="card-image">
        <img :src="product.image" :alt="product.title" />
      </div>
      <div class="card-body">
        <h5 class="card-title">{{ truncateTitle(product.title) }}</h5>
        <p class="card-category">{{ product.category }}</p>
        <div class="card-footer">
          <span class="card-price">${{ product.price }}</span>
          <span class="card-rating">
            ⭐ {{ product.rating?.rate || 'N/A' }}
          </span>
        </div>
      </div>
    </router-link>

    <!-- Toast -->
    <transition name="toast-mini">
      <div v-if="showToast" class="toast-mini">
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useWishlistStore } from '@/stores/wishlist'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const wishlistStore = useWishlistStore()
    const showToast = ref(false)
    const toastMessage = ref('')

    const isInWishlist = computed(() => wishlistStore.isInWishlist(props.product.id))

    const truncateTitle = (title) => {
      return title.length > 50 ? title.substring(0, 50) + '...' : title
    }

    const toggleWishlist = () => {
      const result = wishlistStore.toggleWishlist(props.product)
      toastMessage.value = result.message
      showToast.value = true
      setTimeout(() => {
        showToast.value = false
      }, 2000)
    }

    return {
      truncateTitle,
      isInWishlist,
      showToast,
      toastMessage,
      toggleWishlist
    }
  }
}
</script>

<style scoped>
.product-card {
  position: relative;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.wishlist-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 45px;
  height: 45px;
  background: white;
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.wishlist-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.wishlist-btn.active {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  animation: heartbeat 0.5s ease;
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

.card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.card-image {
  width: 100%;
  height: 250px;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  transition: background 0.3s ease;
}

.product-card:hover .card-image {
  background: #e9ecef;
}

.card-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .card-image img {
  transform: scale(1.05);
}

.card-body {
  padding: 1.25rem;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  min-height: 2.4em;
  line-height: 1.2;
}

.card-category {
  font-size: 0.875rem;
  color: #6c757d;
  text-transform: capitalize;
  margin-bottom: 1rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #42b983;
}

.card-rating {
  font-size: 0.875rem;
  color: #ffc107;
  font-weight: 600;
}

/* Toast Mini */
.toast-mini {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  z-index: 3;
}

.toast-mini-enter-active,
.toast-mini-leave-active {
  transition: all 0.3s ease;
}

.toast-mini-enter-from,
.toast-mini-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}
</style>
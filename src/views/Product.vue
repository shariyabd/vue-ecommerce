<template>
  <div class="product-detail">
    <!-- Loading State -->
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>Loading product...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <div class="error-icon">⚠️</div>
      <h2>Error Loading Product</h2>
      <p>{{ error }}</p>
      <router-link to="/products" class="btn btn-primary">Back to Products</router-link>
    </div>

    <!-- Product Content -->
    <div v-else-if="product" class="product-container">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="separator">›</span>
        <router-link to="/products">Products</router-link>
        <span class="separator">›</span>
        <span class="current">{{ product.title }}</span>
      </nav>

      <div class="product-content">
        <div class="product-left">
          <!-- Product Image -->
          <div class="product-image-container">
            <img :src="product.image" :alt="product.title" class="product-image" />
          </div>
        </div>

        <div class="product-right">
          <!-- Category Badge -->
          <div class="product-category-badge">
            {{ product.category }}
          </div>

          <!-- Product Title -->
          <h1 class="product-title">{{ product.title }}</h1>

          <!-- Rating -->
          <div class="product-rating">
            <div class="stars">
              <span v-for="star in 5" :key="star" class="star" :class="{ filled: star <= Math.round(product.rating?.rate || 0) }">
                ★
              </span>
            </div>
            <span class="rating-value">{{ product.rating?.rate || 'N/A' }}</span>
            <span class="rating-count">({{ product.rating?.count || 0 }} reviews)</span>
          </div>

          <!-- Price -->
          <div class="product-price-section">
            <div class="price-label">Price:</div>
            <div class="product-price">${{ product.price }}</div>
            <div class="price-info">Free shipping on orders over $50</div>
          </div>

          <!-- Description -->
          <div class="product-description-section">
            <h3>Description</h3>
            <p class="product-description">{{ product.description }}</p>
          </div>

          <!-- Quantity Selector -->
          <div class="quantity-section">
            <label class="quantity-label">Quantity:</label>
            <div class="quantity-controls">
              <button @click="decrementQuantity" class="quantity-btn" :disabled="quantity <= 1">
                -
              </button>
              <input 
                type="number" 
                v-model.number="quantity" 
                min="1" 
                max="10" 
                class="quantity-input"
                @input="validateQuantity"
              />
              <button @click="incrementQuantity" class="quantity-btn" :disabled="quantity >= 10">
                +
              </button>
            </div>
            <span class="quantity-hint">Max 10 items per order</span>
          </div>

          <!-- Stock Status -->
          <div class="stock-status in-stock">
            <span class="status-icon">✓</span>
            In Stock - Ready to Ship
          </div>

          <!-- Action Buttons -->
          <div class="product-actions">
            <button 
              @click="toggleWishlist" 
              class="btn btn-wishlist"
              :class="{ active: isInWishlist }"
            >
              <span class="btn-icon">{{ isInWishlist ? '❤️' : '🤍' }}</span>
              <span>{{ isInWishlist ? 'In Wishlist' : 'Add to Wishlist' }}</span>
            </button>

            <div class="main-actions">
              <button 
                @click="addToCart" 
                class="btn btn-add-to-cart"
                :disabled="isAddingToCart"
              >
                <span class="btn-icon">🛒</span>
                <span v-if="isAddingToCart">Adding...</span>
                <span v-else>Add to Cart</span>
              </button>
              
              <button class="btn btn-buy-now">
                <span class="btn-icon">⚡</span>
                Buy Now
              </button>
            </div>
          </div>

          <!-- Already in Cart Notice -->
          <div v-if="isInCart" class="in-cart-notice">
            <span class="notice-icon">✓</span>
            This item is already in your cart
            <router-link to="/cart" class="view-cart-link">View Cart</router-link>
          </div>

          <!-- Additional Actions -->
          <div class="additional-actions">
            <button class="action-link">
              <span>🔗</span> Share Product
            </button>
          </div>

          <!-- Product Features -->
          <div class="product-features">
            <div class="feature-item">
              <span class="feature-icon">🚚</span>
              <div class="feature-text">
                <strong>Free Delivery</strong>
                <p>On orders over $50</p>
              </div>
            </div>
            <div class="feature-item">
              <span class="feature-icon">↩️</span>
              <div class="feature-text">
                <strong>30-Day Returns</strong>
                <p>Easy return policy</p>
              </div>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🔒</span>
              <div class="feature-text">
                <strong>Secure Payment</strong>
                <p>100% secure checkout</p>
              </div>
            </div>
          </div>

          <!-- Back Button -->
          <div class="back-button-container">
            <router-link to="/products" class="btn btn-back">
              ← Back to Products
            </router-link>
          </div>
        </div>
      </div>

      <!-- Related Products Section (Placeholder) -->
      <div class="related-products-section">
        <h2>You May Also Like</h2>
        <p class="coming-soon">Related products coming soon...</p>
      </div>
    </div>

    <!-- Not Found State -->
    <div v-else class="not-found-container">
      <div class="not-found-icon">🔍</div>
      <h2>Product Not Found</h2>
      <p>The product you're looking for doesn't exist.</p>
      <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
    </div>

    <!-- Toast Notification -->
    <transition name="toast">
      <div v-if="showToast" class="toast-notification">
        <span class="toast-icon">✓</span>
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'

export default {
  name: 'Product',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const productStore = useProductStore()
    const cartStore = useCartStore()
    const wishlistStore = useWishlistStore()

    const quantity = ref(1)
    const isAddingToCart = ref(false)
    const showToast = ref(false)
    const toastMessage = ref('')

    // Fetch product when component mounts or route changes
    onMounted(() => {
      fetchProductData()
    })

    watch(() => route.params.id, () => {
      if (route.params.id) {
        fetchProductData()
      }
    })

    const fetchProductData = () => {
      productStore.fetchProduct(route.params.id)
      quantity.value = 1 // Reset quantity
    }

    const incrementQuantity = () => {
      if (quantity.value < 10) {
        quantity.value++
      }
    }

    const decrementQuantity = () => {
      if (quantity.value > 1) {
        quantity.value--
      }
    }

    const validateQuantity = () => {
      if (quantity.value < 1) quantity.value = 1
      if (quantity.value > 10) quantity.value = 10
    }

    const addToCart = async () => {
      if (!productStore.product) return

      isAddingToCart.value = true

      // Simulate adding delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500))

      // Add each quantity as separate calls or modify store to handle quantity
      for (let i = 0; i < quantity.value; i++) {
        cartStore.addToCart(productStore.product)
      }

      // Show success toast
      toastMessage.value = `${quantity.value} item(s) added to cart!`
      showToast.value = true

      // Hide toast after 3 seconds
      setTimeout(() => {
        showToast.value = false
      }, 3000)

      isAddingToCart.value = false
    }

    const toggleWishlist = () => {
      if (productStore.product) {
        const result = wishlistStore.toggleWishlist(productStore.product)
        toastMessage.value = result.message
        showToast.value = true
        setTimeout(() => {
          showToast.value = false
        }, 3000)
      }
    }

    return {
      product: computed(() => productStore.product),
      loading: computed(() => productStore.loading),
      error: computed(() => productStore.error),
      isInCart: computed(() => 
        productStore.product ? cartStore.isInCart(productStore.product.id) : false
      ),
      isInWishlist: computed(() => 
        productStore.product ? wishlistStore.isInWishlist(productStore.product.id) : false
      ),
      quantity,
      isAddingToCart,
      showToast,
      toastMessage,
      incrementQuantity,
      decrementQuantity,
      validateQuantity,
      addToCart,
      toggleWishlist
    }
  }
}
</script>

<style scoped>
.product-detail {
  padding: 20px 0;
  min-height: calc(100vh - 200px);
}

/* Loading State */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-container p {
  color: #6c757d;
  font-size: 1.1rem;
}

/* Error State */
.error-container,
.not-found-container {
  text-align: center;
  padding: 4rem 2rem;
}

.error-icon,
.not-found-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-container h2,
.not-found-container h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.error-container p,
.not-found-container p {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
}

.breadcrumb a {
  color: #42b983;
  text-decoration: none;
  transition: color 0.3s;
}

.breadcrumb a:hover {
  color: #359268;
  text-decoration: underline;
}

.breadcrumb .separator {
  color: #6c757d;
}

.breadcrumb .current {
  color: #6c757d;
  max-width: 300px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Product Container */
.product-container {
  max-width: 1200px;
  margin: 0 auto;
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

/* Left Side - Image */
.product-left {
  position: sticky;
  top: 90px;
  height: fit-content;
}

.product-image-container {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-image {
  max-width: 100%;
  max-height: 500px;
  object-fit: contain;
}

/* Right Side - Details */
.product-right {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.product-category-badge {
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: capitalize;
  width: fit-content;
}

.product-title {
  font-size: 2rem;
  color: #2c3e50;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
}

/* Rating */
.product-rating {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stars {
  display: flex;
  gap: 0.25rem;
}

.star {
  color: #dee2e6;
  font-size: 1.5rem;
}

.star.filled {
  color: #ffc107;
}

.rating-value {
  font-weight: 700;
  color: #2c3e50;
  font-size: 1.1rem;
}

.rating-count {
  color: #6c757d;
  font-size: 0.95rem;
}

/* Price Section */
.product-price-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  border: 2px solid #e9ecef;
}

.price-label {
  font-size: 0.9rem;
  color: #6c757d;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.product-price {
  font-size: 2.5rem;
  color: #42b983;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.price-info {
  font-size: 0.875rem;
  color: #42b983;
  font-weight: 600;
}

/* Description */
.product-description-section h3 {
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.product-description {
  color: #495057;
  line-height: 1.8;
  font-size: 1rem;
}

/* Quantity Section */
.quantity-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.quantity-label {
  font-weight: 600;
  color: #2c3e50;
  font-size: 1rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.quantity-btn {
  width: 45px;
  height: 45px;
  border: 2px solid #dee2e6;
  background: white;
  border-radius: 8px;
  font-size: 1.5rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #495057;
}

.quantity-btn:hover:not(:disabled) {
  border-color: #42b983;
  color: #42b983;
  background: #f8f9fa;
}

.quantity-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.quantity-input {
  width: 80px;
  height: 45px;
  text-align: center;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2c3e50;
}

.quantity-input:focus {
  outline: none;
  border-color: #42b983;
}

.quantity-hint {
  font-size: 0.875rem;
  color: #6c757d;
}

/* Stock Status */
.stock-status {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
}

.stock-status.in-stock {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.status-icon {
  font-size: 1.2rem;
}

/* Action Buttons */
.product-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-actions {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
}

.btn-wishlist {
  width: 100%;
  background: white;
  color: #dc3545;
  border: 2px solid #dc3545;
}

.btn-wishlist:hover {
  background: #dc3545;
  color: white;
}

.btn-wishlist.active {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border-color: #f5576c;
  animation: heartbeat 0.5s ease;
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.btn-wishlist.active:hover {
  background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%);
}

.btn-add-to-cart {
  flex: 2;
  background: #42b983;
  color: white;
}

.btn-add-to-cart:hover:not(:disabled) {
  background: #359268;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 185, 131, 0.3);
}

.btn-add-to-cart:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-buy-now {
  flex: 1;
  background: #2c3e50;
  color: white;
}

.btn-buy-now:hover {
  background: #1a252f;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(44, 62, 80, 0.3);
}

.btn-icon {
  font-size: 1.2rem;
}

/* In Cart Notice */
.in-cart-notice {
  background: #d1ecf1;
  border: 1px solid #bee5eb;
  color: #0c5460;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
}

.notice-icon {
  color: #0c5460;
  font-size: 1.2rem;
}

.view-cart-link {
  margin-left: auto;
  color: #0c5460;
  text-decoration: underline;
  font-weight: 700;
}

/* Additional Actions */
.additional-actions {
  display: flex;
  gap: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.action-link {
  background: none;
  border: none;
  color: #495057;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.3s;
}

.action-link:hover {
  color: #42b983;
}

.action-link span {
  font-size: 1.2rem;
}

/* Product Features */
.product-features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.feature-icon {
  font-size: 1.5rem;
}

.feature-text strong {
  display: block;
  color: #2c3e50;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.feature-text p {
  color: #6c757d;
  font-size: 0.8rem;
  margin: 0;
}

/* Back Button */
.back-button-container {
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.btn-back {
  background: white;
  color: #495057;
  border: 2px solid #dee2e6;
}

.btn-back:hover {
  border-color: #42b983;
  color: #42b983;
  background: #f8f9fa;
}

/* Related Products */
.related-products-section {
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 12px;
  text-align: center;
}

.related-products-section h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.coming-soon {
  color: #6c757d;
  font-style: italic;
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
  .product-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .product-left {
    position: static;
  }

  .product-image-container {
    min-height: 350px;
  }

  .product-title {
    font-size: 1.5rem;
  }

  .product-price {
    font-size: 2rem;
  }

  .product-features {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .main-actions {
    flex-direction: column;
  }

  .btn-add-to-cart,
  .btn-buy-now {
    flex: 1;
    width: 100%;
  }

  .additional-actions {
    flex-direction: column;
    gap: 1rem;
  }

  .breadcrumb {
    font-size: 0.8rem;
  }

  .breadcrumb .current {
    max-width: 150px;
  }

  .toast-notification {
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
}
</style>
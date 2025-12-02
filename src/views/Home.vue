<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Welcome to Vue E-Commerce</h1>
        <p class="hero-subtitle">
          Discover amazing products at unbeatable prices. Shop the latest trends and get free
          shipping on orders over $50.
        </p>
        <div class="hero-actions">
          <router-link to="/products" class="btn btn-primary btn-large">
            Shop Now
          </router-link>
          <router-link to="/products" class="btn btn-outline btn-large">
            Browse Products
          </router-link>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-number">500+</div>
            <div class="stat-label">Products</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">10K+</div>
            <div class="stat-label">Happy Customers</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">4.8★</div>
            <div class="stat-label">Average Rating</div>
          </div>
        </div>
      </div>
      <div class="hero-image">
        <div class="floating-card card-1">
          <span class="card-icon">🛍️</span>
          <span class="card-text">Shop Now</span>
        </div>
        <div class="floating-card card-2">
          <span class="card-icon">🚚</span>
          <span class="card-text">Fast Delivery</span>
        </div>
        <div class="floating-card card-3">
          <span class="card-icon">💳</span>
          <span class="card-text">Secure Payment</span>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories-section">
      <div class="section-header">
        <h2 class="section-title">Shop by Category</h2>
        <p class="section-subtitle">Explore our diverse range of products</p>
      </div>
      <div class="categories-grid">
        <router-link
          v-for="category in categories"
          :key="category.name"
          :to="category.link"
          class="category-card"
        >
          <div class="category-icon">{{ category.icon }}</div>
          <h3 class="category-name">{{ category.name }}</h3>
          <p class="category-count">{{ category.count }} products</p>
          <span class="category-arrow">→</span>
        </router-link>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="featured-section">
      <div class="section-header">
        <h2 class="section-title">Featured Products</h2>
        <p class="section-subtitle">Check out our hand-picked products just for you</p>
      </div>

      <!-- Search and Filter Component -->
      <ProductSearch 
        v-if="productStore.products.length > 0" 
        :products="productStore.products" 
        @filter="handleFilter" 
      />

      <div v-if="loading" class="featured-loading">
        <div class="spinner"></div>
        <p>Loading featured products...</p>
      </div>

      <div v-else-if="displayedProducts.length > 0" class="featured-grid">
        <div
          v-for="product in displayedProducts.slice(0, 8)"
          :key="product.id"
          class="featured-product-card"
        >
          <div class="featured-product-badge">Featured</div>
          <div class="featured-product-image">
            <img :src="product.image" :alt="product.title" />
          </div>
          <div class="featured-product-info">
            <span class="featured-product-category">{{ product.category }}</span>
            <h3 class="featured-product-title">{{ truncateTitle(product.title, 60) }}</h3>
            <div class="featured-product-rating">
              <span class="stars">★★★★★</span>
              <span class="rating-value">{{ product.rating?.rate || '5.0' }}</span>
            </div>
            <div class="featured-product-footer">
              <span class="featured-product-price">${{ product.price }}</span>
              <router-link :to="`/products/${product.id}`" class="btn btn-view">
                View Details
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No products match your criteria</h3>
        <p>Try adjusting your filters</p>
      </div>

      <div v-if="displayedProducts.length > 0" class="section-action">
        <router-link to="/products" class="btn btn-secondary btn-large">
          View All Products
        </router-link>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="benefits-section">
      <div class="section-header">
        <h2 class="section-title">Why Shop With Us?</h2>
        <p class="section-subtitle">We provide the best shopping experience</p>
      </div>
      <div class="benefits-grid">
        <div class="benefit-card">
          <div class="benefit-icon">🚚</div>
          <h3 class="benefit-title">Free Shipping</h3>
          <p class="benefit-description">
            Free delivery on all orders over $50. Fast and reliable shipping nationwide.
          </p>
        </div>
        <div class="benefit-card">
          <div class="benefit-icon">↩️</div>
          <h3 class="benefit-title">Easy Returns</h3>
          <p class="benefit-description">
            30-day hassle-free return policy. Shop with confidence and peace of mind.
          </p>
        </div>
        <div class="benefit-card">
          <div class="benefit-icon">🔒</div>
          <h3 class="benefit-title">Secure Payment</h3>
          <p class="benefit-description">
            100% secure checkout with multiple payment options. Your data is protected.
          </p>
        </div>
        <div class="benefit-card">
          <div class="benefit-icon">💬</div>
          <h3 class="benefit-title">24/7 Support</h3>
          <p class="benefit-description">
            Our customer service team is always ready to help you with any questions.
          </p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-content">
        <h2 class="cta-title">Ready to Start Shopping?</h2>
        <p class="cta-subtitle">
          Join thousands of satisfied customers and discover amazing products today!
        </p>
        <div class="cta-actions">
          <router-link v-if="!isLoggedIn" to="/register" class="btn btn-primary btn-large">
            Create Account
          </router-link>
          <router-link to="/products" class="btn btn-outline-white btn-large">
            Explore Products
          </router-link>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter-section">
      <div class="newsletter-content">
        <div class="newsletter-icon">📧</div>
        <h3 class="newsletter-title">Subscribe to Our Newsletter</h3>
        <p class="newsletter-subtitle">
          Get the latest updates on new products and exclusive offers!
        </p>
        <form @submit.prevent="handleSubscribe" class="newsletter-form">
          <input
            type="email"
            v-model="email"
            placeholder="Enter your email"
            class="newsletter-input"
            required
          />
          <button type="submit" class="btn btn-primary" :disabled="isSubscribing">
            <span v-if="isSubscribing">Subscribing...</span>
            <span v-else>Subscribe</span>
          </button>
        </form>
        <p v-if="subscribeMessage" class="subscribe-message" :class="{ success: subscribeSuccess }">
          {{ subscribeMessage }}
        </p>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import ProductSearch from '@/components/ProductSearch.vue'

export default {
  name: 'Home',
  components: {
    ProductSearch
  },
  setup() {
    const productStore = useProductStore()
    const userStore = useUserStore()
    
    const email = ref('')
    const isSubscribing = ref(false)
    const subscribeMessage = ref('')
    const subscribeSuccess = ref(false)
    const displayedProducts = ref([])

    const categories = [
      { name: "Electronics", icon: "💻", count: "150+", link: "/products" },
      { name: "Fashion", icon: "👕", count: "200+", link: "/products" },
      { name: "Home & Living", icon: "🏠", count: "100+", link: "/products" },
      { name: "Sports", icon: "⚽", count: "80+", link: "/products" },
      { name: "Books", icon: "📚", count: "120+", link: "/products" },
      { name: "Toys", icon: "🎮", count: "90+", link: "/products" }
    ]

    const loading = computed(() => productStore.loading)
    const isLoggedIn = computed(() => userStore.isLoggedIn)

    const handleFilter = (filteredProducts) => {
      displayedProducts.value = filteredProducts
    }

    const truncateTitle = (title, length = 50) => {
      return title.length > length ? title.substring(0, length) + '...' : title
    }

    const handleSubscribe = async () => {
      if (!email.value) return

      isSubscribing.value = true
      subscribeMessage.value = ''

      await new Promise(resolve => setTimeout(resolve, 1500))

      subscribeSuccess.value = true
      subscribeMessage.value = 'Successfully subscribed! Check your email for confirmation.'
      email.value = ''

      setTimeout(() => {
        subscribeMessage.value = ''
      }, 5000)

      isSubscribing.value = false
    }

    onMounted(() => {
      if (productStore.products.length === 0) {
        productStore.fetchProducts()
      }
    })

    return {
      productStore,
      categories,
      loading,
      isLoggedIn,
      email,
      isSubscribing,
      subscribeMessage,
      subscribeSuccess,
      displayedProducts,
      handleFilter,
      truncateTitle,
      handleSubscribe
    }
  }
}
</script>

<style scoped>
.home {
  width: 100%;
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 5rem 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  margin-bottom: 4rem;
  border-radius: 0 0 50px 50px;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>');
  background-size: cover;
  background-position: bottom;
  opacity: 0.3;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  animation: fadeInUp 0.8s ease-out;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  line-height: 1.6;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-actions {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 900;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.95rem;
  opacity: 0.9;
}

.hero-image {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.floating-card {
  position: absolute;
  background: white;
  color: #2c3e50;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  animation: float 3s ease-in-out infinite;
}

.card-icon {
  font-size: 2rem;
}

.floating-card.card-1 {
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.floating-card.card-2 {
  top: 50%;
  right: 10%;
  animation-delay: 1s;
}

.floating-card.card-3 {
  bottom: 10%;
  left: 30%;
  animation-delay: 2s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Section Common Styles */
section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-title {
  font-size: 2.5rem;
  color: #2c3e50;
  font-weight: 800;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #6c757d;
}

/* Categories Section */
.categories-section {
  background: #f8f9fa;
  border-radius: 30px;
  margin-bottom: 4rem;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: white;
  padding: 2rem 1.5rem;
  border-radius: 16px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
}

.category-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #42b983, #667eea);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.category-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.category-card:hover::before {
  transform: scaleX(1);
}

.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.category-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.category-count {
  color: #6c757d;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.category-arrow {
  display: inline-block;
  color: #42b983;
  font-size: 1.5rem;
  font-weight: 700;
  transition: transform 0.3s ease;
}

.category-card:hover .category-arrow {
  transform: translateX(5px);
}

/* Featured Products Section */
.featured-section {
  margin-bottom: 4rem;
}

.featured-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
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

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.featured-product-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
}

.featured-product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.featured-product-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #42b983;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  z-index: 1;
  text-transform: uppercase;
}

.featured-product-image {
  height: 250px;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.featured-product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.featured-product-info {
  padding: 1.5rem;
}

.featured-product-category {
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  margin-bottom: 0.75rem;
}

.featured-product-title {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.75rem;
  min-height: 2.5em;
  line-height: 1.25;
}

.featured-product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stars {
  color: #ffc107;
  font-size: 0.9rem;
}

.rating-value {
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
}

.featured-product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.featured-product-price {
  font-size: 1.75rem;
  font-weight: 800;
  color: #42b983;
}

.btn-view {
  background: #42b983;
  color: white;
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.btn-view:hover {
  background: #359268;
  transform: scale(1.05);
}

.no-results {
  text-align: center;
  padding: 3rem 2rem;
  background: white;
  border-radius: 16px;
  margin: 2rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.no-results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.no-results h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}

.no-results p {
  color: #6c757d;
}

.section-action {
  text-align: center;
}

/* Benefits Section */
.benefits-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 30px;
  margin-bottom: 4rem;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.benefit-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.benefit-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.benefit-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.benefit-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.75rem;
}

.benefit-description {
  color: #6c757d;
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #42b983 0%, #359268 100%);
  color: white;
  padding: 5rem 2rem;
  border-radius: 30px;
  text-align: center;
  margin-bottom: 4rem;
}

.cta-title {
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;
}

.cta-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

/* Newsletter Section */
.newsletter-section {
  background: #2c3e50;
  color: white;
  padding: 4rem 2rem;
  border-radius: 30px;
  text-align: center;
}

.newsletter-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.newsletter-title {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.newsletter-subtitle {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto 1rem;
  gap: 1rem;
}

.newsletter-input {
  flex: 1;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
}

.newsletter-input:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.3);
}

.newsletter-form .btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  white-space: nowrap;
}

.subscribe-message {
  color: #e74c3c;
  font-size: 0.9rem;
  margin-top: 1rem;
}

.subscribe-message.success {
  color: #42b983;
}

/* Button Styles */
.btn {
  display: inline-block;
  padding: 0.875rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.btn-large {
  padding: 1.25rem 2.5rem;
  font-size: 1.1rem;
}

.btn-primary {
  background: #42b983;
  color: white;
}

.btn-primary:hover {
  background: #359268;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 185, 131, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(108, 117, 125, 0.3);
}

.btn-outline {
  background: white;
  color: #667eea;
  border: 2px solid white;
}

.btn-outline:hover {
  background: transparent;
  color: white;
}

.btn-outline-white {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-outline-white:hover {
  background: white;
  color: #42b983;
}

/* Responsive Design */
@media (max-width: 992px) {
  .hero-section {
    grid-template-columns: 1fr;
    padding: 3rem 2rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-image {
    height: 300px;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .categories-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }

  .cta-title {
    font-size: 2rem;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }

  .cta-actions .btn {
    width: 100%;
    max-width: 300px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .hero-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .stat-number {
    font-size: 1.75rem;
  }

  .stat-label {
    font-size: 0.8rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .featured-grid {
    grid-template-columns: 1fr;
  }

  .benefits-grid {
    grid-template-columns: 1fr;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .newsletter-form .btn {
    width: 100%;
  }

  .floating-card {
    padding: 0.75rem 1rem;
    font-size: 0.85rem;
  }

  .card-icon {
    font-size: 1.5rem;
  }
}

@media (max-width: 576px) {
  section {
    padding: 3rem 1rem;
  }

  .hero-section {
    padding: 2rem 1rem;
    border-radius: 0 0 30px 30px;
  }

  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .category-card {
    padding: 1.5rem 1rem;
  }

  .category-icon {
    font-size: 2rem;
  }

  .category-name {
    font-size: 1rem;
  }
}
</style>
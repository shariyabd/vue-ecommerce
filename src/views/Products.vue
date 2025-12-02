<template>
  <div class="products">
    <div class="products-header">
      <h1>Our Products</h1>
      <p class="products-subtitle">Discover amazing products at great prices</p>
    </div>

    <!-- Search and Filter Component -->
    <ProductSearch :products="products" @filter="handleFilter" />

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading products...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>Error: {{ error }}</p>
      <button @click="retry" class="btn btn-primary">Retry</button>
    </div>

    <div v-else-if="displayedProducts.length === 0" class="no-results">
      <div class="no-results-icon">🔍</div>
      <h2>No products found</h2>
      <p>Try adjusting your search or filters</p>
    </div>

    <div v-else class="product-list">
      <ProductCard v-for="product in displayedProducts" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useProductStore } from '@/stores/product'
import ProductCard from '@/components/ProductCard.vue'
import ProductSearch from '@/components/ProductSearch.vue'

export default {
  name: 'Products',
  components: {
    ProductCard,
    ProductSearch
  },
  setup() {
    const productStore = useProductStore()
    const displayedProducts = ref([])

    onMounted(() => {
      if (productStore.products.length === 0) {
        productStore.fetchProducts()
      }
    })

    const handleFilter = (filteredProducts) => {
      displayedProducts.value = filteredProducts
    }

    const retry = () => {
      productStore.fetchProducts()
    }

    return {
      products: computed(() => productStore.products),
      loading: computed(() => productStore.loading),
      error: computed(() => productStore.error),
      displayedProducts,
      handleFilter,
      retry
    }
  }
}
</script>

<style scoped>
.products {
  padding: 2rem 0;
  max-width: 1400px;
  margin: 0 auto;
}

.products-header {
  text-align: center;
  margin-bottom: 3rem;
}

.products-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 800;
}

.products-subtitle {
  color: #6c757d;
  font-size: 1.1rem;
}

.loading,
.error,
.no-results {
  text-align: center;
  padding: 4rem 2rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading p,
.error p {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.no-results-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.no-results h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.no-results p {
  color: #6c757d;
  font-size: 1.1rem;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .products {
    padding: 1rem 0;
  }

  .products-header h1 {
    font-size: 2rem;
  }

  .product-list {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 576px) {
  .product-list {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
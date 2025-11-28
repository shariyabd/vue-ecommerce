<template>
  <div class="products">
    <h1>Products</h1>
    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script>
import { onMounted, computed } from 'vue'
import { useProductStore } from '../stores/product'
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'Products',
  components: {
    ProductCard
  },
  setup() {
    const productStore = useProductStore()

    onMounted(() => {
      productStore.fetchProducts()
    })

    return {
      products: computed(() => productStore.products)
    }
  }
}
</script>

<style scoped>
.product-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>

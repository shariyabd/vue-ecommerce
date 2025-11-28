<template>
  <div class="product" v-if="product">
    <div class="row">
      <div class="col-md-6">
        <img :src="product.image" class="img-fluid" alt="..." />
      </div>
      <div class="col-md-6">
        <h1>{{ product.title }}</h1>
        <p>{{ product.description }}</p>
        <h3>${{ product.price }}</h3>
        <button @click="addToCart" class="btn btn-primary">Add to Cart</button>
      </div>
    </div>
  </div>
</template>

<script>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'

export default {
  name: 'Product',
  setup() {
    const route = useRoute()
    const productStore = useProductStore()
    const cartStore = useCartStore()

    onMounted(() => {
      productStore.fetchProduct(route.params.id)
    })

    const addToCart = () => {
      cartStore.addToCart(productStore.product)
    }

    return {
      product: computed(() => productStore.product),
      addToCart
    }
  }
}
</script>

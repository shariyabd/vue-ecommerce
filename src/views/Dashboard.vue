<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <div class="row">
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Products</h5>
            <p class="card-text">
              Total products: {{ productStore.products.length }}
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Users</h5>
            <p class="card-text">
              Total users: {{ userStore.isLoggedIn ? 1 : 0 }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { useProductStore } from '../stores/product'
import { useUserStore } from '../stores/user'
import { useOrderStore } from '../stores/order'

export default {
  name: 'Dashboard',
  setup() {
    const productStore = useProductStore()
    const userStore = useUserStore()
    const orderStore = useOrderStore()

    // Initialize data when component mounts
    onMounted(() => {
      if (productStore.products.length === 0) {
        productStore.fetchProducts()
      }
      // Load orders from localStorage if needed
      orderStore.loadFromLocalStorage()
    })

    return {
      productStore,
      userStore,
      orderStore
    }
  }
}
</script>
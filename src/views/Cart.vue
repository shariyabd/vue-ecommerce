<template>
  <div class="cart">
    <h1>Cart</h1>
    <div v-if="cartItems.length">
      <table class="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cartItems" :key="item.id">
            <td>{{ item.title }}</td>
            <td>${{ item.price }}</td>
            <td>{{ item.quantity }}</td>
            <td>${{ item.price * item.quantity }}</td>
            <td>
              <button
                @click="removeFromCart(item.id)"
                class="btn btn-danger btn-sm"
              >
                Remove
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="text-end">
        <h3>Total: ${{ cartTotal }}</h3>
        <button @click="clearCart" class="btn btn-danger">Clear Cart</button>
        <button class="btn btn-primary">Checkout</button>
      </div>
    </div>
    <div v-else>
      <p>Your cart is empty.</p>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

export default {
  name: 'Cart',
  setup() {
    const cartStore = useCartStore()

    const removeFromCart = (productId) => {
      cartStore.removeFromCart(productId)
    }

    const clearCart = () => {
      cartStore.clearCart()
    }

    return {
      cartItems: computed(() => cartStore.items),
      cartTotal: computed(() => cartStore.cartTotal),
      removeFromCart,
      clearCart
    }
  }
}
</script>

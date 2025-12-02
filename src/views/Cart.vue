<template>
  <div class="cart">
    <h1>Shopping Cart</h1>

    <div v-if="cartItems.length > 0" class="cart-content">
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <div class="item-image">
            <img :src="item.image" :alt="item.title" />
          </div>
          <div class="item-details">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-price">${{ item.price }}</p>
          </div>
          <div class="item-quantity">
            <button @click="decrementQuantity(item.id)" class="quantity-btn">-</button>
            <input
              type="number"
              :value="item.quantity"
              @change="updateQuantity(item.id, $event.target.value)"
              min="1"
              class="quantity-input"
            />
            <button @click="incrementQuantity(item.id)" class="quantity-btn">+</button>
          </div>
          <div class="item-total">
            <p class="total-price">${{ (item.price * item.quantity).toFixed(2) }}</p>
          </div>
          <div class="item-remove">
            <button @click="confirmRemove(item)" class="btn-remove" title="Remove item">
              ✕
            </button>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <div class="summary-card">
          <h2>Order Summary</h2>
          <div class="summary-row">
            <span>Items ({{ cartItemsCount }}):</span>
            <span>${{ cartTotal }}</span>
          </div>
          <div class="summary-row">
            <span>Shipping:</span>
            <span>FREE</span>
          </div>
          <div class="summary-row summary-total">
            <span>Total:</span>
            <span>${{ cartTotal }}</span>
          </div>
         <router-link to="/checkout" class="btn btn-primary btn-block">
          Proceed to Checkout
        </router-link>
          <button @click="confirmClearCart" class="btn btn-secondary btn-block">
            Clear Cart
          </button>
          <router-link to="/products" class="btn btn-outline btn-block">
            Continue Shopping
          </router-link>
        </div>
      </div>
    </div>

    <div v-else class="cart-empty">
      <div class="empty-icon">🛒</div>
      <h2>Your cart is empty</h2>
      <p>Add some products to get started!</p>
      <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'Cart',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()

    const removeFromCart = (productId) => {
      cartStore.removeFromCart(productId)
    }

    const updateQuantity = (productId, quantity) => {
      const qty = parseInt(quantity)
      if (!isNaN(qty) && qty > 0) {
        cartStore.updateQuantity(productId, qty)
      }
    }

    const incrementQuantity = (productId) => {
      cartStore.incrementQuantity(productId)
    }

    const decrementQuantity = (productId) => {
      cartStore.decrementQuantity(productId)
    }

    const clearCart = () => {
      cartStore.clearCart()
    }

    const confirmRemove = (item) => {
      if (confirm(`Remove "${item.title}" from cart?`)) {
        removeFromCart(item.id)
      }
    }

    const confirmClearCart = () => {
      if (confirm('Are you sure you want to clear your cart?')) {
        clearCart()
      }
    }

    const checkout = () => {
      alert('Checkout functionality will be implemented soon!')
      // Future: router.push('/checkout')
    }

    return {
      cartItems: computed(() => cartStore.items),
      cartTotal: computed(() => cartStore.cartTotal),
      cartItemsCount: computed(() => cartStore.cartItemsCount),
      removeFromCart,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      clearCart,
      confirmRemove,
      confirmClearCart,
      checkout
    }
  }
}
</script>

<style scoped>
.cart {
  padding: 20px 0;
}

.cart h1 {
  margin-bottom: 2rem;
  color: #2c3e50;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 120px 1fr 150px 120px 50px;
  gap: 1.5rem;
  align-items: center;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.item-image {
  width: 100%;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 4px;
  padding: 10px;
}

.item-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.item-details {
  min-width: 0;
}

.item-title {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.item-price {
  font-size: 1.1rem;
  color: #42b983;
  font-weight: 600;
  margin: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #dee2e6;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.quantity-btn:hover {
  background: #42b983;
  color: white;
  border-color: #42b983;
}

.quantity-input {
  width: 60px;
  height: 32px;
  text-align: center;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 1rem;
}

.quantity-input:focus {
  outline: none;
  border-color: #42b983;
}

.item-total {
  text-align: right;
}

.total-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
}

.item-remove {
  display: flex;
  justify-content: center;
}

.btn-remove {
  width: 32px;
  height: 32px;
  border: none;
  background: #dc3545;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.btn-remove:hover {
  background: #c82333;
  transform: scale(1.1);
}

.cart-summary {
  position: sticky;
  top: 20px;
  height: fit-content;
}

.summary-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-card h2 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e9ecef;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 1rem;
  color: #495057;
}

.summary-total {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50;
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 2px solid #e9ecef;
}

.btn-block {
  width: 100%;
  margin-bottom: 0.75rem;
  text-align: center;
}

.btn-outline {
  background: white;
  color: #42b983;
  border: 2px solid #42b983;
}

.btn-outline:hover {
  background: #42b983;
  color: white;
}

.cart-empty {
  text-align: center;
  padding: 4rem 0;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.cart-empty h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.cart-empty p {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

@media (max-width: 992px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 80px 1fr 120px 100px 40px;
    gap: 1rem;
    padding: 1rem;
  }

  .item-image {
    height: 80px;
  }

  .item-title {
    font-size: 0.9rem;
  }

  .summary-card {
    position: static;
  }
}

@media (max-width: 576px) {
  .cart-item {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .item-image {
    width: 100%;
    height: 150px;
  }

  .item-quantity {
    justify-content: center;
  }

  .item-total {
    text-align: center;
  }

  .item-remove {
    justify-content: center;
  }
}
</style>
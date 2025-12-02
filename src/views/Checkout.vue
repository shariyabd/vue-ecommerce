<template>
  <div class="checkout">
    <div class="checkout-container">
      <!-- Checkout Header -->
      <div class="checkout-header">
        <h1 class="checkout-title">Checkout</h1>
        <div class="checkout-steps">
          <div class="step" :class="{ active: currentStep >= 1, completed: currentStep > 1 }">
            <div class="step-circle">
              <span v-if="currentStep > 1">✓</span>
              <span v-else>1</span>
            </div>
            <span class="step-label">Cart</span>
          </div>
          <div class="step-line" :class="{ active: currentStep >= 2 }"></div>
          <div class="step" :class="{ active: currentStep >= 2, completed: currentStep > 2 }">
            <div class="step-circle">
              <span v-if="currentStep > 2">✓</span>
              <span v-else>2</span>
            </div>
            <span class="step-label">Shipping</span>
          </div>
          <div class="step-line" :class="{ active: currentStep >= 3 }"></div>
          <div class="step" :class="{ active: currentStep >= 3, completed: currentStep > 3 }">
            <div class="step-circle">
              <span v-if="currentStep > 3">✓</span>
              <span v-else>3</span>
            </div>
            <span class="step-label">Payment</span>
          </div>
          <div class="step-line" :class="{ active: currentStep >= 4 }"></div>
          <div class="step" :class="{ active: currentStep >= 4, completed: currentStep > 4 }">
            <div class="step-circle">
              <span v-if="currentStep > 4">✓</span>
              <span v-else>4</span>
            </div>
            <span class="step-label">Confirm</span>
          </div>
        </div>
      </div>

      <div class="checkout-content">
        <!-- Left Side - Forms -->
        <div class="checkout-main">
          <!-- Step 1: Cart Review -->
          <div v-if="currentStep === 1" class="checkout-step">
            <h2 class="step-title">
              <span class="step-icon">🛒</span>
              Review Your Cart
            </h2>
            
            <div v-if="cartItems.length === 0" class="empty-cart">
              <div class="empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to continue with checkout</p>
              <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
            </div>

            <div v-else class="cart-items-list">
              <div v-for="item in cartItems" :key="item.id" class="cart-item-checkout">
                <div class="item-image">
                  <img :src="item.image" :alt="item.title" />
                </div>
                <div class="item-details">
                  <h4 class="item-name">{{ item.title }}</h4>
                  <p class="item-quantity">Quantity: {{ item.quantity }}</p>
                </div>
                <div class="item-price">
                  <span class="price">${{ (item.price * item.quantity).toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <div v-if="cartItems.length > 0" class="step-actions">
              <router-link to="/cart" class="btn btn-secondary">
                ← Back to Cart
              </router-link>
              <button @click="nextStep" class="btn btn-primary">
                Continue to Shipping →
              </button>
            </div>
          </div>

          <!-- Step 2: Shipping Information -->
          <div v-if="currentStep === 2" class="checkout-step">
            <h2 class="step-title">
              <span class="step-icon">📦</span>
              Shipping Information
            </h2>

            <form @submit.prevent="nextStep" class="checkout-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName" class="form-label">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    v-model="shippingInfo.firstName"
                    class="form-control"
                    required
                    placeholder="John"
                  />
                </div>
                <div class="form-group">
                  <label for="lastName" class="form-label">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    v-model="shippingInfo.lastName"
                    class="form-control"
                    required
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="email" class="form-label">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  v-model="shippingInfo.email"
                  class="form-control"
                  required
                  placeholder="john.doe@example.com"
                />
              </div>

              <div class="form-group">
                <label for="phone" class="form-label">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  v-model="shippingInfo.phone"
                  class="form-control"
                  required
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div class="form-group">
                <label for="address" class="form-label">Street Address *</label>
                <input
                  type="text"
                  id="address"
                  v-model="shippingInfo.address"
                  class="form-control"
                  required
                  placeholder="123 Main Street"
                />
              </div>

              <div class="form-group">
                <label for="apartment" class="form-label">Apartment, Suite, etc. (Optional)</label>
                <input
                  type="text"
                  id="apartment"
                  v-model="shippingInfo.apartment"
                  class="form-control"
                  placeholder="Apt 4B"
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="city" class="form-label">City *</label>
                  <input
                    type="text"
                    id="city"
                    v-model="shippingInfo.city"
                    class="form-control"
                    required
                    placeholder="New York"
                  />
                </div>
                <div class="form-group">
                  <label for="state" class="form-label">State *</label>
                  <input
                    type="text"
                    id="state"
                    v-model="shippingInfo.state"
                    class="form-control"
                    required
                    placeholder="NY"
                  />
                </div>
                <div class="form-group">
                  <label for="zipCode" class="form-label">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    v-model="shippingInfo.zipCode"
                    class="form-control"
                    required
                    placeholder="10001"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="country" class="form-label">Country *</label>
                <select id="country" v-model="shippingInfo.country" class="form-control" required>
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
              </div>

              <div class="step-actions">
                <button type="button" @click="prevStep" class="btn btn-secondary">
                  ← Back
                </button>
                <button type="submit" class="btn btn-primary">
                  Continue to Payment →
                </button>
              </div>
            </form>
          </div>

          <!-- Step 3: Payment Information -->
          <div v-if="currentStep === 3" class="checkout-step">
            <h2 class="step-title">
              <span class="step-icon">💳</span>
              Payment Information
            </h2>

            <form @submit.prevent="nextStep" class="checkout-form">
              <div class="payment-methods">
                <label class="payment-method" :class="{ active: paymentInfo.method === 'card' }">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    v-model="paymentInfo.method"
                  />
                  <span class="method-icon">💳</span>
                  <span class="method-name">Credit/Debit Card</span>
                </label>
                <label class="payment-method" :class="{ active: paymentInfo.method === 'paypal' }">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    v-model="paymentInfo.method"
                  />
                  <span class="method-icon">🅿️</span>
                  <span class="method-name">PayPal</span>
                </label>
                <label class="payment-method" :class="{ active: paymentInfo.method === 'cod' }">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    v-model="paymentInfo.method"
                  />
                  <span class="method-icon">💵</span>
                  <span class="method-name">Cash on Delivery</span>
                </label>
              </div>

              <div v-if="paymentInfo.method === 'card'" class="card-details">
                <div class="form-group">
                  <label for="cardNumber" class="form-label">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    v-model="paymentInfo.cardNumber"
                    class="form-control"
                    placeholder="1234 5678 9012 3456"
                    maxlength="19"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="cardName" class="form-label">Cardholder Name *</label>
                  <input
                    type="text"
                    id="cardName"
                    v-model="paymentInfo.cardName"
                    class="form-control"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="expiryDate" class="form-label">Expiry Date *</label>
                    <input
                      type="text"
                      id="expiryDate"
                      v-model="paymentInfo.expiryDate"
                      class="form-control"
                      placeholder="MM/YY"
                      maxlength="5"
                      required
                    />
                  </div>
                  <div class="form-group">
                    <label for="cvv" class="form-label">CVV *</label>
                    <input
                      type="text"
                      id="cvv"
                      v-model="paymentInfo.cvv"
                      class="form-control"
                      placeholder="123"
                      maxlength="4"
                      required
                    />
                  </div>
                </div>
              </div>

              <div v-if="paymentInfo.method === 'paypal'" class="paypal-info">
                <div class="info-box">
                  <p>You will be redirected to PayPal to complete your payment securely.</p>
                </div>
              </div>

              <div v-if="paymentInfo.method === 'cod'" class="cod-info">
                <div class="info-box">
                  <p>Pay with cash when your order is delivered. Additional fees may apply.</p>
                </div>
              </div>

              <div class="step-actions">
                <button type="button" @click="prevStep" class="btn btn-secondary">
                  ← Back
                </button>
                <button type="submit" class="btn btn-primary">
                  Review Order →
                </button>
              </div>
            </form>
          </div>

          <!-- Step 4: Order Confirmation -->
          <div v-if="currentStep === 4" class="checkout-step">
            <h2 class="step-title">
              <span class="step-icon">✅</span>
              Review & Confirm Order
            </h2>

            <div class="order-review">
              <div class="review-section">
                <h3 class="review-title">Shipping Information</h3>
                <div class="review-content">
                  <p><strong>{{ shippingInfo.firstName }} {{ shippingInfo.lastName }}</strong></p>
                  <p>{{ shippingInfo.email }}</p>
                  <p>{{ shippingInfo.phone }}</p>
                  <p>{{ shippingInfo.address }}</p>
                  <p v-if="shippingInfo.apartment">{{ shippingInfo.apartment }}</p>
                  <p>{{ shippingInfo.city }}, {{ shippingInfo.state }} {{ shippingInfo.zipCode }}</p>
                  <p>{{ shippingInfo.country }}</p>
                </div>
                <button @click="currentStep = 2" class="btn-edit">Edit</button>
              </div>

              <div class="review-section">
                <h3 class="review-title">Payment Method</h3>
                <div class="review-content">
                  <p v-if="paymentInfo.method === 'card'">
                    <strong>Credit/Debit Card</strong><br>
                    **** **** **** {{ paymentInfo.cardNumber.slice(-4) }}
                  </p>
                  <p v-if="paymentInfo.method === 'paypal'">
                    <strong>PayPal</strong>
                  </p>
                  <p v-if="paymentInfo.method === 'cod'">
                    <strong>Cash on Delivery</strong>
                  </p>
                </div>
                <button @click="currentStep = 3" class="btn-edit">Edit</button>
              </div>

              <div class="review-section">
                <h3 class="review-title">Order Items</h3>
                <div class="review-items">
                  <div v-for="item in cartItems" :key="item.id" class="review-item">
                    <img :src="item.image" :alt="item.title" class="review-item-image" />
                    <div class="review-item-details">
                      <p class="review-item-name">{{ item.title }}</p>
                      <p class="review-item-qty">Qty: {{ item.quantity }}</p>
                    </div>
                    <p class="review-item-price">${{ (item.price * item.quantity).toFixed(2) }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="step-actions">
              <button type="button" @click="prevStep" class="btn btn-secondary">
                ← Back
              </button>
              <button @click="placeOrder" class="btn btn-primary btn-large" :disabled="isProcessing">
                <span v-if="isProcessing">Processing Order...</span>
                <span v-else>Place Order (${{ cartTotal }})</span>
              </button>
            </div>
          </div>

          <!-- Step 5: Order Success -->
          <div v-if="currentStep === 5" class="checkout-step order-success">
            <div class="success-icon">
              <span class="checkmark">✓</span>
            </div>
            <h2 class="success-title">Order Placed Successfully!</h2>
            <p class="success-message">
              Thank you for your order! Your order number is <strong>#{{ orderNumber }}</strong>
            </p>
            <div class="success-details">
              <p>A confirmation email has been sent to {{ shippingInfo.email }}</p>
              <p>Estimated delivery: 3-5 business days</p>
            </div>
            <div class="success-actions">
              <router-link to="/products" class="btn btn-primary">
                Continue Shopping
              </router-link>
              <router-link to="/" class="btn btn-secondary">
                Back to Home
              </router-link>
            </div>
          </div>
        </div>

        <!-- Right Side - Order Summary -->
        <div v-if="currentStep !== 5" class="checkout-sidebar">
          <div class="order-summary">
            <h3 class="summary-title">Order Summary</h3>
            
            <div class="summary-items">
              <div v-for="item in cartItems.slice(0, 3)" :key="item.id" class="summary-item">
                <img :src="item.image" :alt="item.title" class="summary-item-image" />
                <div class="summary-item-details">
                  <p class="summary-item-name">{{ truncateTitle(item.title, 30) }}</p>
                  <p class="summary-item-qty">Qty: {{ item.quantity }}</p>
                </div>
                <p class="summary-item-price">${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>
              <p v-if="cartItems.length > 3" class="summary-more">
                +{{ cartItems.length - 3 }} more item(s)
              </p>
            </div>

            <div class="summary-totals">
              <div class="summary-row">
                <span>Subtotal</span>
                <span>${{ cartTotal }}</span>
              </div>
              <div class="summary-row">
                <span>Shipping</span>
                <span>{{ parseFloat(cartTotal) >= 50 ? 'FREE' : '$5.00' }}</span>
              </div>
              <div class="summary-row">
                <span>Tax</span>
                <span>${{ tax }}</span>
              </div>
              <div class="summary-row summary-total">
                <span>Total</span>
                <span>${{ total }}</span>
              </div>
            </div>

            <div class="summary-benefits">
              <div class="benefit-item">
                <span class="benefit-icon">🚚</span>
                <span class="benefit-text">Free shipping on orders over $50</span>
              </div>
              <div class="benefit-item">
                <span class="benefit-icon">🔒</span>
                <span class="benefit-text">Secure checkout</span>
              </div>
              <div class="benefit-item">
                <span class="benefit-icon">↩️</span>
                <span class="benefit-text">30-day return policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
export default {
  name: 'Checkout',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()
    const orderStore = useOrderStore()
    const currentStep = ref(1)
    const isProcessing = ref(false)
    const orderNumber = ref('')

    const shippingInfo = ref({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      apartment: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    })

    const paymentInfo = ref({
      method: 'card',
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: ''
    })

    const cartItems = computed(() => cartStore.items)
    const cartTotal = computed(() => cartStore.cartTotal)
    
    const shippingCost = computed(() => {
      return parseFloat(cartTotal.value) >= 50 ? 0 : 5
    })

    const tax = computed(() => {
      return (parseFloat(cartTotal.value) * 0.08).toFixed(2)
    })

    const total = computed(() => {
      return (parseFloat(cartTotal.value) + shippingCost.value + parseFloat(tax.value)).toFixed(2)
    })

    const nextStep = () => {
      if (currentStep.value < 4) {
        currentStep.value++
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    const prevStep = () => {
      if (currentStep.value > 1) {
        currentStep.value--
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

   const placeOrder = async () => {
  isProcessing.value = true

  // Simulate order processing
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Create order in store
  const orderData = {
    items: cartItems.value.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      quantity: item.quantity
    })),
    subtotal: cartTotal.value,
    shipping: shippingCost.value.toFixed(2),
    tax: tax.value,
    total: total.value,
    shippingInfo: shippingInfo.value,
    paymentMethod: paymentInfo.value.method
  }

  const order = orderStore.createOrder(orderData)
  orderNumber.value = order.orderNumber

  // Clear cart
  cartStore.clearCart()

  // Move to success step
  currentStep.value = 5
  isProcessing.value = false

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

    const truncateTitle = (title, length) => {
      return title.length > length ? title.substring(0, length) + '...' : title
    }

    return {
      currentStep,
      isProcessing,
      orderNumber,
      shippingInfo,
      paymentInfo,
      cartItems,
      cartTotal,
      shippingCost,
      tax,
      total,
      nextStep,
      prevStep,
      placeOrder,
      truncateTitle
    }
  }
}
</script>

<style scoped>
.checkout {
  padding: 2rem 0 4rem;
  background: #f8f9fa;
  min-height: calc(100vh - 200px);
}

.checkout-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Header */
.checkout-header {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.checkout-title {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-weight: 800;
  text-align: center;
}

/* Steps */
.checkout-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 800px;
  margin: 0 auto;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.step-circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #e9ecef;
  color: #6c757d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
  transition: all 0.3s ease;
}

.step.active .step-circle {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: scale(1.1);
}

.step.completed .step-circle {
  background: #42b983;
  color: white;
}

.step-label {
  font-size: 0.875rem;
  color: #6c757d;
  font-weight: 600;
}

.step.active .step-label {
  color: #667eea;
}

.step-line {
  flex: 1;
  height: 3px;
  background: #e9ecef;
  margin: 0 1rem;
  transition: all 0.3s ease;
}

.step-line.active {
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

/* Content Layout */
.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  align-items: start;
}

/* Main Content */
.checkout-main {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.checkout-step {
  animation: fadeIn 0.4s ease;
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

.step-title {
  font-size: 1.75rem;
  color: #2c3e50;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-weight: 700;
}

.step-icon {
  font-size: 2rem;
}

/* Cart Items */
.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-cart h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.empty-cart p {
  color: #6c757d;
  margin-bottom: 2rem;
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.cart-item-checkout {
  display: grid;
  grid-template-columns: 100px 1fr auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.cart-item-checkout:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
}

.item-image {
  width: 100px;
  height: 100px;
  background: #f8f9fa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
}

.item-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.item-details {
  min-width: 0;
}

.item-name {
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-quantity {
  color: #6c757d;
  font-size: 0.9rem;
}

.item-price .price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #42b983;
}

/* Form Styles */
.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
}

.form-control {
  padding: 0.875rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-control:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

select.form-control {
  cursor: pointer;
}

/* Payment Methods */
.payment-methods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.payment-method {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.payment-method:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.payment-method.active {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.payment-method input[type="radio"] {
  display: none;
}

.method-icon {
  font-size: 2.5rem;
}

.method-name {
  font-weight: 600;
  color: #2c3e50;
  text-align: center;
}

.card-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-box {
  padding: 1.5rem;
  background: #e7f5ff;
  border: 1px solid #74c0fc;
  border-radius: 8px;
  color: #1864ab;
}

.info-box p {
  margin: 0;
  line-height: 1.6;
}

/* Order Review */
.order-review {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.review-section {
  padding: 1.5rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  position: relative;
}

.review-title {
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
}

.review-content {
  color: #495057;
  line-height: 1.8;
}

.review-content p {
  margin-bottom: 0.25rem;
}

.btn-edit {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.9rem;
  text-decoration: underline;
}

.btn-edit:hover {
  color: #764ba2;
}

.review-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.review-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 1rem;
  align-items: center;
}

.review-item-image {
  width: 60px;
  height: 60px;
  object-fit: contain;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.5rem;
}

.review-item-details {
  min-width: 0;
}

.review-item-name {
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.95rem;
  margin-bottom: 0.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.review-item-qty {
  color: #6c757d;
  font-size: 0.85rem;
}

.review-item-price {
  font-weight: 700;
  color: #42b983;
  font-size: 1.1rem;
}

/* Order Success */
.order-success {
  text-align: center;
  padding: 3rem 2rem;
}

.success-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 2rem;
  background: linear-gradient(135deg, #42b983 0%, #359268 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: scaleIn 0.5s ease;
}

@keyframes scaleIn {
  from {
    transform: scale(0);
  }
  to {
    transform: scale(1);
  }
}

.checkmark {
  color: white;
  font-size: 4rem;
  font-weight: 700;
}

.success-title {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 800;
}

.success-message {
  font-size: 1.1rem;
  color: #495057;
  margin-bottom: 2rem;
}

.success-details {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.success-details p {
  color: #6c757d;
  margin-bottom: 0.5rem;
}

.success-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

/* Sidebar */
.checkout-sidebar {
  position: sticky;
  top: 90px;
}

.order-summary {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.summary-title {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e9ecef;
}

.summary-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 1rem;
  align-items: center;
}

.summary-item-image {
  width: 60px;
  height: 60px;
  object-fit: contain;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.5rem;
}

.summary-item-details {
  min-width: 0;
}

.summary-item-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.summary-item-qty {
  font-size: 0.8rem;
  color: #6c757d;
}

.summary-item-price {
  font-weight: 700;
  color: #42b983;
}

.summary-more {
  text-align: center;
  color: #6c757d;
  font-size: 0.9rem;
  font-style: italic;
}

.summary-totals {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e9ecef;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  color: #495057;
}

.summary-total {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  padding-top: 0.75rem;
  margin-top: 0.75rem;
  border-top: 2px solid #e9ecef;
}

.summary-benefits {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.benefit-icon {
  font-size: 1.5rem;
}

.benefit-text {
  color: #6c757d;
  font-size: 0.9rem;
}

/* Step Actions */
.step-actions {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #e9ecef;
}

/* Button Styles */
.btn {
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-large {
  padding: 1.25rem 2.5rem;
  font-size: 1.1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 992px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }

  .checkout-sidebar {
    position: static;
    order: -1;
  }

  .checkout-steps {
    flex-wrap: wrap;
    gap: 1rem;
  }

  .step-line {
    display: none;
  }
}

@media (max-width: 768px) {
  .checkout-container {
    padding: 0 1rem;
  }

  .checkout-header,
  .checkout-main,
  .order-summary {
    padding: 1.5rem;
  }

  .checkout-title {
    font-size: 1.5rem;
  }

  .step-circle {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }

  .step-label {
    font-size: 0.75rem;
  }

  .cart-item-checkout {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
  }

  .item-price {
    grid-column: 1 / -1;
    text-align: right;
  }

  .step-actions {
    flex-direction: column;
  }

  .step-actions .btn {
    width: 100%;
  }

  .payment-methods {
    grid-template-columns: 1fr;
  }

  .success-actions {
    flex-direction: column;
  }

  .success-actions .btn {
    width: 100%;
  }
}

@media (max-width: 576px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .checkout-steps {
    font-size: 0.85rem;
  }

  .step-title {
    font-size: 1.25rem;
  }

  .step-icon {
    font-size: 1.5rem;
  }
}
</style>
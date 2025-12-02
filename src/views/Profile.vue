<template>
  <div class="profile">
    <div v-if="isLoggedIn" class="profile-content">
      <div class="profile-header">
        <div class="profile-avatar">
          <img :src="user.avatar" :alt="user.name" />
        </div>
        <div class="profile-info">
          <h1>{{ user.name }}</h1>
          <p class="email">{{ user.email }}</p>
          <p class="member-since">
            Member since {{ formatDate(user.createdAt) }}
          </p>
        </div>
      </div>

      <div class="profile-section">
        <h2>Account Information</h2>
        <div class="info-grid">
          <div class="info-item">
            <label>Full Name</label>
            <p>{{ user.name }}</p>
          </div>
          <div class="info-item">
            <label>Email Address</label>
            <p>{{ user.email }}</p>
          </div>
          <div class="info-item">
            <label>User ID</label>
            <p>#{{ user.id }}</p>
          </div>
          <div class="info-item">
            <label>Account Status</label>
            <p class="status-active">Active</p>
          </div>
        </div>
      </div>

      <div class="profile-section">
        <h2>Quick Stats</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">🛒</div>
            <div class="stat-value">{{ cartItemsCount }}</div>
            <div class="stat-label">Items in Cart</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-value">${{ cartTotal }}</div>
            <div class="stat-label">Cart Total</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📦</div>
            <div class="stat-value">{{ recentOrders.length }}</div>
            <div class="stat-label">Orders Placed</div>
          </div>
        </div>
      </div>

      <!-- Orders Section -->
      <div class="profile-section">
        <div class="section-header-with-action">
          <h2>Recent Orders</h2>
          <router-link to="/orders" class="view-all-link">View All Orders →</router-link>
        </div>
        
        <div v-if="recentOrders.length === 0" class="no-orders">
          <p>You haven't placed any orders yet.</p>
          <router-link to="/products" class="btn btn-primary">Start Shopping</router-link>
        </div>

        <div v-else class="orders-preview">
          <div 
            v-for="order in recentOrders" 
            :key="order.id" 
            class="order-preview-card"
          >
            <div class="order-preview-header">
              <span class="order-number">Order #{{ order.orderNumber }}</span>
              <span :class="['order-status', `status-${order.status}`]">
                {{ getStatusText(order.status) }}
              </span>
            </div>
            <div class="order-preview-body">
              <span>{{ formatOrderDate(order.createdAt) }}</span>
              <span class="order-total">${{ order.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="profile-actions">
        <router-link to="/cart" class="btn btn-primary">View Cart</router-link>
        <router-link to="/products" class="btn btn-secondary">Browse Products</router-link>
        <button @click="handleLogout" class="btn btn-danger">Logout</button>
      </div>
    </div>

    <div v-else class="not-logged-in">
      <div class="login-prompt">
        <div class="prompt-icon">👤</div>
        <h2>Not Logged In</h2>
        <p>Please log in to view your profile.</p>
        <router-link to="/login" class="btn btn-primary">Login</router-link>
        <router-link to="/register" class="btn btn-secondary">Register</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'

export default {
  name: 'Profile',
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    const cartStore = useCartStore()
    const orderStore = useOrderStore()

    const handleLogout = () => {
      if (confirm('Are you sure you want to logout?')) {
        userStore.logout()
        router.push('/')
      }
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    const getStatusText = (status) => {
      const texts = {
        pending: 'Pending',
        processing: 'Processing',
        shipped: 'Shipped',
        delivered: 'Delivered',
        cancelled: 'Cancelled'
      }
      return texts[status] || status
    }

    const formatOrderDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      })
    }

    return {
      isLoggedIn: computed(() => userStore.isLoggedIn),
      user: computed(() => userStore.user),
      cartItemsCount: computed(() => cartStore.cartItemsCount),
      cartTotal: computed(() => cartStore.cartTotal),
      recentOrders: computed(() => orderStore.recentOrders),
      handleLogout,
      formatDate,
      getStatusText,
      formatOrderDate
    }
  }
}
</script>

<style scoped>
.profile {
  padding: 20px 0;
  max-width: 900px;
  margin: 0 auto;
}

.profile-content {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.profile-header {
  background: linear-gradient(135deg, #42b983 0%, #359268 100%);
  padding: 3rem 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  color: white;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.profile-info .email {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0.25rem;
}

.profile-info .member-since {
  font-size: 0.9rem;
  opacity: 0.8;
}

.profile-section {
  padding: 2rem;
  border-bottom: 1px solid #e9ecef;
}

.profile-section:last-of-type {
  border-bottom: none;
}

.profile-section h2 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.info-item label {
  display: block;
  font-size: 0.875rem;
  color: #6c757d;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-item p {
  font-size: 1.1rem;
  color: #2c3e50;
  font-weight: 500;
}

.status-active {
  color: #42b983;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #42b983;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.9rem;
  color: #6c757d;
}

/* Orders Section Styles */
.section-header-with-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header-with-action h2 {
  margin-bottom: 0;
}

.view-all-link {
  color: #42b983;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.view-all-link:hover {
  color: #359268;
  text-decoration: underline;
}

.no-orders {
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.no-orders p {
  color: #6c757d;
  margin-bottom: 1rem;
}

.orders-preview {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-preview-card {
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.order-preview-card:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.order-preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.order-number {
  font-weight: 700;
  color: #2c3e50;
}

.order-status {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
}

.status-pending { background: #fff3cd; color: #856404; }
.status-processing { background: #cfe2ff; color: #084298; }
.status-shipped { background: #d1ecf1; color: #0c5460; }
.status-delivered { background: #d4edda; color: #155724; }
.status-cancelled { background: #f8d7da; color: #721c24; }

.order-preview-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #6c757d;
  font-size: 0.9rem;
}

.order-total {
  font-weight: 700;
  color: #42b983;
  font-size: 1.1rem;
}

.profile-actions {
  padding: 2rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.profile-actions .btn {
  flex: 1;
  min-width: 150px;
  text-align: center;
}

.not-logged-in {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-prompt {
  text-align: center;
  background: white;
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 400px;
}

.prompt-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.login-prompt h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.login-prompt p {
  color: #6c757d;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.login-prompt .btn {
  margin: 0.5rem;
  min-width: 150px;
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .profile-avatar {
    width: 100px;
    height: 100px;
  }

  .info-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .profile-actions {
    flex-direction: column;
  }

  .profile-actions .btn {
    width: 100%;
  }
}
</style>
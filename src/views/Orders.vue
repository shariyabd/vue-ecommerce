<template>
  <div class="orders-page">
    <div class="orders-header">
      <h1 class="orders-title">
        <span class="title-icon">📦</span>
        My Orders
      </h1>
      <p class="orders-subtitle">Track and manage your orders</p>
    </div>

    <!-- Orders Stats -->
    <div class="orders-stats">
      <div class="stat-card">
        <div class="stat-icon">📦</div>
        <div class="stat-content">
          <div class="stat-value">{{ totalOrders }}</div>
          <div class="stat-label">Total Orders</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">💰</div>
        <div class="stat-content">
          <div class="stat-value">${{ totalSpent }}</div>
          <div class="stat-label">Total Spent</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🚚</div>
        <div class="stat-content">
          <div class="stat-value">{{ pendingOrders }}</div>
          <div class="stat-label">Pending Orders</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✓</div>
        <div class="stat-content">
          <div class="stat-value">{{ completedOrders }}</div>
          <div class="stat-label">Completed</div>
        </div>
      </div>
    </div>

    <!-- Filter Tabs -->
    <div class="filter-tabs">
      <button
        v-for="status in statusFilters"
        :key="status.value"
        @click="selectedStatus = status.value"
        class="filter-tab"
        :class="{ active: selectedStatus === status.value }"
      >
        <span class="tab-icon">{{ status.icon }}</span>
        <span class="tab-label">{{ status.label }}</span>
        <span v-if="getStatusCount(status.value) > 0" class="tab-badge">
          {{ getStatusCount(status.value) }}
        </span>
      </button>
    </div>

    <!-- Empty State -->
    <div v-if="orders.length === 0" class="empty-orders">
      <div class="empty-icon">📦</div>
      <h2>No Orders Yet</h2>
      <p>Start shopping to see your orders here!</p>
      <router-link to="/products" class="btn btn-primary btn-large">
        Browse Products
      </router-link>
    </div>

    <!-- Orders List -->
    <div v-else class="orders-list">
      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="order-card"
        @click="selectOrder(order)"
      >
        <div class="order-header">
          <div class="order-id">
            <span class="id-label">Order #</span>
            <span class="id-value">{{ order.orderNumber }}</span>
          </div>
          <div class="order-status" :class="`status-${order.status}`">
            <span class="status-icon">{{ getStatusIcon(order.status) }}</span>
            <span class="status-text">{{ getStatusText(order.status) }}</span>
          </div>
        </div>

        <div class="order-body">
          <div class="order-date">
            <span class="date-icon">📅</span>
            <span class="date-text">{{ formatDate(order.date) }}</span>
          </div>

          <div class="order-items">
            <div class="items-preview">
              <div v-for="item in order.items.slice(0, 3)" :key="item.id" class="item-image">
                <img :src="item.image" :alt="item.title" />
              </div>
              <div v-if="order.items.length > 3" class="items-more">
                +{{ order.items.length - 3 }}
              </div>
            </div>
            <div class="items-count">{{ order.items.length }} item(s)</div>
          </div>

          <div class="order-total">
            <span class="total-label">Total:</span>
            <span class="total-value">${{ order.total }}</span>
          </div>
        </div>

        <div class="order-footer">
          <button @click.stop="viewOrderDetails(order)" class="btn btn-view">
            View Details
          </button>
          <button
            v-if="order.status === 'pending'"
            @click.stop="confirmCancel(order.id)"
            class="btn btn-cancel"
          >
            Cancel Order
          </button>
          <button v-if="order.status === 'delivered'" class="btn btn-reorder">
            Reorder
          </button>
        </div>
      </div>
    </div>

    <!-- Order Details Modal -->
    <transition name="modal">
      <div v-if="selectedOrder" class="modal-overlay" @click="closeModal">
        <div class="modal-content" @click.stop>
          <button @click="closeModal" class="modal-close">✕</button>
          
          <div class="modal-header">
            <h2>Order Details</h2>
            <div class="order-status-large" :class="`status-${selectedOrder.status}`">
              {{ getStatusText(selectedOrder.status) }}
            </div>
          </div>

          <div class="modal-body">
            <div class="detail-section">
              <h3>Order Information</h3>
              <div class="detail-row">
                <span class="detail-label">Order Number:</span>
                <span class="detail-value">{{ selectedOrder.orderNumber }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Order Date:</span>
                <span class="detail-value">{{ formatDate(selectedOrder.date) }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Payment Method:</span>
                <span class="detail-value">{{ getPaymentMethodText(selectedOrder.paymentMethod) }}</span>
              </div>
            </div>

            <div class="detail-section">
              <h3>Shipping Address</h3>
              <p class="address">
                {{ selectedOrder.shippingInfo.firstName }} {{ selectedOrder.shippingInfo.lastName }}<br>
                {{ selectedOrder.shippingInfo.address }}<br>
                <span v-if="selectedOrder.shippingInfo.apartment">{{ selectedOrder.shippingInfo.apartment }}<br></span>
                {{ selectedOrder.shippingInfo.city }}, {{ selectedOrder.shippingInfo.state }} {{ selectedOrder.shippingInfo.zipCode }}<br>
                {{ selectedOrder.shippingInfo.country }}
              </p>
            </div>

            <div class="detail-section">
              <h3>Order Items</h3>
              <div class="modal-items">
                <div v-for="item in selectedOrder.items" :key="item.id" class="modal-item">
                  <div class="modal-item-image">
                    <img :src="item.image" :alt="item.title" />
                  </div>
                  <div class="modal-item-details">
                    <p class="modal-item-name">{{ item.title }}</p>
                    <p class="modal-item-qty">Quantity: {{ item.quantity }}</p>
                  </div>
                  <div class="modal-item-price">
                    ${{ (item.price * item.quantity).toFixed(2) }}
                  </div>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h3>Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal:</span>
                <span>${{ selectedOrder.subtotal }}</span>
              </div>
              <div class="summary-row">
                <span>Shipping:</span>
                <span>${{ selectedOrder.shipping }}</span>
              </div>
              <div class="summary-row">
                <span>Tax:</span>
                <span>${{ selectedOrder.tax }}</span>
              </div>
              <div class="summary-row summary-total">
                <span>Total:</span>
                <span>${{ selectedOrder.total }}</span>
              </div>
            </div>

            <div class="detail-section">
              <h3>Order Timeline</h3>
              <div class="timeline">
                <div
                  v-for="(history, index) in selectedOrder.statusHistory"
                  :key="index"
                  class="timeline-item"
                >
                  <div class="timeline-icon">✓</div>
                  <div class="timeline-content">
                    <div class="timeline-status">{{ history.message }}</div>
                    <div class="timeline-date">{{ formatDate(history.date) }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Toast Notification -->
    <transition name="toast">
      <div v-if="showToast" class="toast-notification">
        <span class="toast-icon">{{ toastIcon }}</span>
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order'

export default {
  name: 'Orders',
  setup() {
    const router = useRouter()
    const orderStore = useOrderStore()

    const selectedStatus = ref('all')
    const selectedOrder = ref(null)
    const showToast = ref(false)
    const toastMessage = ref('')
    const toastIcon = ref('✓')

    const statusFilters = [
      { value: 'all', label: 'All Orders', icon: '📦' },
      { value: 'pending', label: 'Pending', icon: '⏳' },
      { value: 'processing', label: 'Processing', icon: '🔄' },
      { value: 'shipped', label: 'Shipped', icon: '🚚' },
      { value: 'delivered', label: 'Delivered', icon: '✓' },
      { value: 'cancelled', label: 'Cancelled', icon: '✕' }
    ]

    const orders = computed(() => orderStore.orders)
    const totalOrders = computed(() => orderStore.totalOrders)
    const totalSpent = computed(() => orderStore.totalSpent)
    
    const pendingOrders = computed(() => 
      orderStore.orders.filter(o => o.status === 'pending' || o.status === 'processing').length
    )
    
    const completedOrders = computed(() => 
      orderStore.orders.filter(o => o.status === 'delivered').length
    )

    const filteredOrders = computed(() => {
      if (selectedStatus.value === 'all') {
        return orders.value
      }
      return orders.value.filter(order => order.status === selectedStatus.value)
    })

    const getStatusCount = (status) => {
      if (status === 'all') return totalOrders.value
      return orders.value.filter(order => order.status === status).length
    }

    const getStatusIcon = (status) => {
      const icons = {
        pending: '⏳',
        processing: '🔄',
        shipped: '🚚',
        delivered: '✓',
        cancelled: '✕'
      }
      return icons[status] || '📦'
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

    const getPaymentMethodText = (method) => {
      const methods = {
        card: 'Credit/Debit Card',
        paypal: 'PayPal',
        cod: 'Cash on Delivery'
      }
      return methods[method] || method
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const selectOrder = (order) => {
      selectedOrder.value = order
    }

    const viewOrderDetails = (order) => {
      selectedOrder.value = order
    }

    const closeModal = () => {
      selectedOrder.value = null
    }

    const confirmCancel = (orderId) => {
      if (confirm('Are you sure you want to cancel this order?')) {
        const result = orderStore.cancelOrder(orderId)
        showToastNotification(result.message, result.success ? 'success' : 'error')
      }
    }

    const showToastNotification = (message, type = 'success') => {
      toastMessage.value = message
      toastIcon.value = type === 'success' ? '✓' : '✕'
      showToast.value = true
      setTimeout(() => {
        showToast.value = false
      }, 3000)
    }

    return {
      statusFilters,
      selectedStatus,
      selectedOrder,
      orders,
      totalOrders,
      totalSpent,
      pendingOrders,
      completedOrders,
      filteredOrders,
      showToast,
      toastMessage,
      toastIcon,
      getStatusCount,
      getStatusIcon,
      getStatusText,
      getPaymentMethodText,
      formatDate,
      selectOrder,
      viewOrderDetails,
      closeModal,
      confirmCancel
    }
  }
}
</script>

<style scoped>
.orders-page {
  padding: 2rem 0 4rem;
  max-width: 1400px;
  margin: 0 auto;
}

/* Header */
.orders-header {
  text-align: center;
  margin-bottom: 3rem;
}

.orders-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.title-icon {
  font-size: 3rem;
}

.orders-subtitle {
  color: #6c757d;
  font-size: 1.1rem;
}

/* Stats */
.orders-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 3rem;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.stat-label {
  color: #6c757d;
  font-size: 0.95rem;
}

/* Filter Tabs */
.filter-tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  position: relative;
}

.filter-tab:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.filter-tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

.tab-icon {
  font-size: 1.25rem;
}

.tab-label {
  font-weight: 600;
}

.tab-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #dc3545;
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  min-width: 20px;
  text-align: center;
}

.filter-tab.active .tab-badge {
  background: white;
  color: #667eea;
}

/* Empty State */
.empty-orders {
  text-align: center;
  padding: 5rem 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.empty-icon {
  font-size: 6rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
}

.empty-orders h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.empty-orders p {
  color: #6c757d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

/* Orders List */
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.order-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e9ecef;
}

.order-id {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.id-label {
  color: #6c757d;
  font-size: 0.95rem;
}

.id-value {
  font-weight: 700;
  color: #2c3e50;
  font-size: 1.1rem;
}

.order-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-processing {
  background: #cfe2ff;
  color: #084298;
}

.status-shipped {
  background: #d1ecf1;
  color: #0c5460;
}

.status-delivered {
  background: #d4edda;
  color: #155724;
}

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.order-body {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 2rem;
  align-items: center;
  margin-bottom: 1.5rem;
}

.order-date {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c757d;
  font-size: 0.95rem;
}

.date-icon {
  font-size: 1.25rem;
}

.order-items {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.items-preview {
  display: flex;
  gap: 0.5rem;
}

.item-image {
  width: 50px;
  height: 50px;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.items-more {
  width: 50px;
  height: 50px;
  background: #e9ecef;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #495057;
  font-size: 0.9rem;
}

.items-count {
  color: #6c757d;
  font-size: 0.9rem;
}

.order-total {
  text-align: right;
}

.total-label {
  color: #6c757d;
  font-size: 0.9rem;
  display: block;
  margin-bottom: 0.25rem;
}

.total-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: #42b983;
}

.order-footer {
  display: flex;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 2px solid #e9ecef;
}

/* Buttons */
.btn {
  padding: 0.75rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
}

.btn-large {
  padding: 1.25rem 2.5rem;
  font-size: 1.1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.btn-view {
  flex: 1;
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-view:hover {
  background: #667eea;
  color: white;
}

.btn-cancel {
  background: white;
  color: #dc3545;
  border: 2px solid #dc3545;
}

.btn-cancel:hover {
  background: #dc3545;
  color: white;
}

.btn-reorder {
  background: #42b983;
  color: white;
}

.btn-reorder:hover {
  background: #359268;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 2rem;
  overflow-y: auto;
}

.modal-content {
  background: white;
  border-radius: 16px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 40px;
  height: 40px;
  background: #f8f9fa;
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1;
}

.modal-close:hover {
  background: #dc3545;
  color: white;
  transform: rotate(90deg);
}

.modal-header {
  padding: 2rem;
  border-bottom: 2px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h2 {
  font-size: 1.75rem;
  color: #2c3e50;
  font-weight: 800;
}

.order-status-large {
  padding: 0.75rem 1.5rem;
  border-radius: 20px;
  font-weight: 700;
  font-size: 1rem;
}

.modal-body {
  padding: 2rem;
}

.detail-section {
  margin-bottom: 2rem;
}

.detail-section h3 {
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;
}

.detail-label {
  color: #6c757d;
  font-weight: 600;
}

.detail-value {
  color: #2c3e50;
  font-weight: 600;
}

.address {
  color: #495057;
  line-height: 1.8;
}

.modal-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.modal-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.modal-item-image {
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 8px;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-item-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.modal-item-name {
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.modal-item-qty {
  color: #6c757d;
  font-size: 0.9rem;
}

.modal-item-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #42b983;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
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

/* Timeline */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.timeline-item {
  display: flex;
  gap: 1rem;
}

.timeline-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #42b983 0%, #359268 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}

.timeline-content {
  flex: 1;
}

.timeline-status {
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.timeline-date {
  color: #6c757d;
  font-size: 0.9rem;
}

/* Modal Animation */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9);
}

/* Toast */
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
  z-index: 3000;
}

.toast-icon {
  font-size: 1.5rem;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  transform: translateY(100px);
  opacity: 0;
}

/* Responsive Design */
@media (max-width: 992px) {
  .orders-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .order-body {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .order-total {
    text-align: left;
  }

  .modal-overlay {
    padding: 1rem;
  }
}

@media (max-width: 768px) {
  .orders-page {
    padding: 1rem 0 3rem;
  }

  .orders-title {
    font-size: 2rem;
  }

  .orders-stats {
    grid-template-columns: 1fr;
  }

  .filter-tabs {
    overflow-x: auto;
  }

  .order-footer {
    flex-direction: column;
  }

  .order-footer .btn {
    width: 100%;
  }

  .modal-item {
    grid-template-columns: 60px 1fr;
  }

  .modal-item-price {
    grid-column: 1 / -1;
    text-align: right;
  }

  .toast-notification {
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
}
</style>
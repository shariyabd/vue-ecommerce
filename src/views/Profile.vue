<template>
  <div class="profile">
    <h1>Profile</h1>
    <div v-if="isLoggedIn">
      <p>Welcome, {{ user.name }}!</p>
      <p>Email: {{ user.email }}</p>
      <button @click="logout" class="btn btn-primary">Logout</button>
    </div>
    <div v-else>
      <p>Please log in to view your profile.</p>
      <router-link to="/login" class="btn btn-primary">Login</router-link>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useUserStore } from '../stores/user'

export default {
  name: 'Profile',
  setup() {
    const userStore = useUserStore()

    const logout = () => {
      userStore.logout()
    }

    return {
      isLoggedIn: computed(() => userStore.isLoggedIn),
      user: computed(() => userStore.user),
      logout
    }
  }
}
</script>

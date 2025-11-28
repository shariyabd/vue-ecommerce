<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container">
      <a class="navbar-brand" href="#">Vue E-Commerce</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" active-class="active"
              >Home</router-link
            >
          </li>
          <li class="nav-item">
            <router-link to="/products" class="nav-link" active-class="active"
              >Products</router-link
            >
          </li>
          <li class="nav-item">
            <router-link to="/cart" class="nav-link" active-class="active"
              >Cart</router-link
            >
          </li>
          <li class="nav-item">
            <router-link to="/profile" class="nav-link" active-class="active"
              >Profile</router-link
            >
          </li>
          <li class="nav-item">
            <router-link to="/dashboard" class="nav-link" active-class="active"
              >Dashboard</router-link
            >
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.router-link-exact-active {
  color: #42b983 !important;
}
</style>

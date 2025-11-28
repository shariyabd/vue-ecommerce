<template>
  <div class="card" style="width: 18rem">
    <img :src="product.image" class="card-img-top" alt="..." />
    <div class="card-body">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text">{{ product.price }}</p>
      <router-link :to="'/products/' + product.id" class="btn btn-primary"
        >View Details</router-link
      >
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  }
}
</script>

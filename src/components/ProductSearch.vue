<template>
  <div class="product-search">
    <div class="search-container">
      <!-- Search Bar -->
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          v-model="searchQuery"
          @input="handleSearch"
          placeholder="Search products..."
          class="search-input"
        />
        <button v-if="searchQuery" @click="clearSearch" class="clear-btn">✕</button>
      </div>

      <!-- Filter Toggle Button (Mobile) -->
      <button @click="toggleFilters" class="filter-toggle-btn">
        <span class="filter-icon">🎛️</span>
        <span>Filters</span>
        <span v-if="activeFiltersCount > 0" class="filter-badge">{{ activeFiltersCount }}</span>
      </button>
    </div>

    <!-- Filters Panel -->
    <transition name="slide-down">
      <div v-show="showFilters" class="filters-panel">
        <div class="filters-container">
          <!-- Category Filter -->
          <div class="filter-group">
            <h3 class="filter-title">
              <span class="filter-icon">📁</span>
              Category
            </h3>
            <div class="filter-options">
              <label
                v-for="category in categories"
                :key="category"
                class="filter-option"
                :class="{ active: selectedCategories.includes(category) }"
              >
                <input
                  type="checkbox"
                  :value="category"
                  v-model="selectedCategories"
                  @change="applyFilters"
                />
                <span class="checkbox-custom"></span>
                <span class="option-label">{{ category }}</span>
                <span class="option-count">({{ getCategoryCount(category) }})</span>
              </label>
            </div>
          </div>

          <!-- Price Range Filter -->
          <div class="filter-group">
            <h3 class="filter-title">
              <span class="filter-icon">💰</span>
              Price Range
            </h3>
            <div class="price-range">
              <div class="price-inputs">
                <div class="price-input-group">
                  <label>Min</label>
                  <input
                    type="number"
                    v-model.number="priceRange.min"
                    @input="applyFilters"
                    min="0"
                    placeholder="0"
                    class="price-input"
                  />
                </div>
                <span class="price-separator">-</span>
                <div class="price-input-group">
                  <label>Max</label>
                  <input
                    type="number"
                    v-model.number="priceRange.max"
                    @input="applyFilters"
                    min="0"
                    placeholder="1000"
                    class="price-input"
                  />
                </div>
              </div>
              <div class="price-presets">
                <button
                  v-for="preset in pricePresets"
                  :key="preset.label"
                  @click="setPriceRange(preset.min, preset.max)"
                  class="price-preset-btn"
                  :class="{ active: priceRange.min === preset.min && priceRange.max === preset.max }"
                >
                  {{ preset.label }}
                </button>
              </div>
            </div>
          </div>

          <!-- Rating Filter -->
          <div class="filter-group">
            <h3 class="filter-title">
              <span class="filter-icon">⭐</span>
              Rating
            </h3>
            <div class="filter-options">
              <label
                v-for="rating in [4, 3, 2, 1]"
                :key="rating"
                class="filter-option rating-option"
                :class="{ active: minRating === rating }"
              >
                <input
                  type="radio"
                  :value="rating"
                  v-model="minRating"
                  @change="applyFilters"
                  name="rating"
                />
                <span class="radio-custom"></span>
                <span class="stars-display">
                  <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= rating }">
                    ★
                  </span>
                </span>
                <span class="rating-text">& Up</span>
              </label>
            </div>
          </div>

          <!-- Sort By -->
          <div class="filter-group">
            <h3 class="filter-title">
              <span class="filter-icon">🔄</span>
              Sort By
            </h3>
            <select v-model="sortBy" @change="applyFilters" class="sort-select">
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <!-- Filter Actions -->
          <div class="filter-actions">
            <button @click="clearAllFilters" class="btn btn-clear">
              Clear All
            </button>
            <button @click="toggleFilters" class="btn btn-apply">
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Active Filters Display -->
    <div v-if="activeFiltersCount > 0" class="active-filters">
      <div class="active-filters-container">
        <span class="active-filters-label">Active Filters:</span>
        <div class="active-filters-tags">
          <span
            v-for="category in selectedCategories"
            :key="category"
            class="filter-tag"
            @click="removeCategory(category)"
          >
            {{ category }}
            <button class="tag-remove">✕</button>
          </span>
          <span v-if="priceRange.min > 0 || priceRange.max < 1000" class="filter-tag" @click="clearPriceRange">
            ${{ priceRange.min }} - ${{ priceRange.max }}
            <button class="tag-remove">✕</button>
          </span>
          <span v-if="minRating > 0" class="filter-tag" @click="clearRating">
            {{ minRating }}★ & Up
            <button class="tag-remove">✕</button>
          </span>
        </div>
        <button @click="clearAllFilters" class="clear-all-btn">Clear All</button>
      </div>
    </div>

    <!-- Results Count -->
    <div class="results-info">
      <p class="results-count">
        Showing <strong>{{ filteredProducts.length }}</strong> of
        <strong>{{ totalProducts }}</strong> products
      </p>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'

export default {
  name: 'ProductSearch',
  props: {
    products: {
      type: Array,
      required: true
    }
  },
  emits: ['filter'],
  setup(props, { emit }) {
    const searchQuery = ref('')
    const showFilters = ref(false)
    const selectedCategories = ref([])
    const priceRange = ref({ min: 0, max: 1000 })
    const minRating = ref(0)
    const sortBy = ref('default')

    const pricePresets = [
      { label: 'Under $25', min: 0, max: 25 },
      { label: '$25 - $50', min: 25, max: 50 },
      { label: '$50 - $100', min: 50, max: 100 },
      { label: 'Over $100', min: 100, max: 1000 }
    ]

    // Get unique categories from products
    const categories = computed(() => {
      const cats = [...new Set(props.products.map((p) => p.category))]
      return cats.map((cat) => cat.charAt(0).toUpperCase() + cat.slice(1))
    })

    const totalProducts = computed(() => props.products.length)

    const getCategoryCount = (category) => {
      return props.products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      ).length
    }

    const activeFiltersCount = computed(() => {
      let count = selectedCategories.value.length
      if (priceRange.value.min > 0 || priceRange.value.max < 1000) count++
      if (minRating.value > 0) count++
      return count
    })

    const filteredProducts = computed(() => {
      let filtered = [...props.products]

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        )
      }

      // Category filter
      if (selectedCategories.value.length > 0) {
        filtered = filtered.filter((p) =>
          selectedCategories.value.some(
            (cat) => cat.toLowerCase() === p.category.toLowerCase()
          )
        )
      }

      // Price filter
      filtered = filtered.filter(
        (p) => p.price >= priceRange.value.min && p.price <= priceRange.value.max
      )

      // Rating filter
      if (minRating.value > 0) {
        filtered = filtered.filter((p) => (p.rating?.rate || 0) >= minRating.value)
      }

      // Sort
      switch (sortBy.value) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'name-asc':
          filtered.sort((a, b) => a.title.localeCompare(b.title))
          break
        case 'name-desc':
          filtered.sort((a, b) => b.title.localeCompare(a.title))
          break
        case 'rating':
          filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
          break
      }

      return filtered
    })

    const handleSearch = () => {
      applyFilters()
    }

    const clearSearch = () => {
      searchQuery.value = ''
      applyFilters()
    }

    const toggleFilters = () => {
      showFilters.value = !showFilters.value
    }

    const applyFilters = () => {
      emit('filter', filteredProducts.value)
    }

    const clearAllFilters = () => {
      searchQuery.value = ''
      selectedCategories.value = []
      priceRange.value = { min: 0, max: 1000 }
      minRating.value = 0
      sortBy.value = 'default'
      applyFilters()
    }

    const removeCategory = (category) => {
      selectedCategories.value = selectedCategories.value.filter((c) => c !== category)
      applyFilters()
    }

    const clearPriceRange = () => {
      priceRange.value = { min: 0, max: 1000 }
      applyFilters()
    }

    const clearRating = () => {
      minRating.value = 0
      applyFilters()
    }

    const setPriceRange = (min, max) => {
      priceRange.value = { min, max }
      applyFilters()
    }

    // Watch for changes and emit filtered products
    watch(
      filteredProducts,
      (newVal) => {
        emit('filter', newVal)
      },
      { immediate: true }
    )

    return {
      searchQuery,
      showFilters,
      selectedCategories,
      priceRange,
      minRating,
      sortBy,
      categories,
      pricePresets,
      totalProducts,
      activeFiltersCount,
      filteredProducts,
      handleSearch,
      clearSearch,
      toggleFilters,
      applyFilters,
      clearAllFilters,
      removeCategory,
      clearPriceRange,
      clearRating,
      setPriceRange,
      getCategoryCount
    }
  }
}
</script>

<style scoped>
.product-search {
  margin-bottom: 2rem;
}

/* Search Container */
.search-container {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.search-box {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
}

.search-box:focus-within {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-icon {
  font-size: 1.25rem;
  color: #6c757d;
  margin-right: 0.75rem;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 1rem;
  color: #2c3e50;
  background: transparent;
}

.search-input::placeholder {
  color: #adb5bd;
}

.clear-btn {
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  font-size: 1.25rem;
  padding: 0.25rem;
  transition: color 0.3s ease;
}

.clear-btn:hover {
  color: #dc3545;
}

.filter-toggle-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  position: relative;
}

.filter-toggle-btn:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.filter-icon {
  font-size: 1.25rem;
}

.filter-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  min-width: 20px;
  text-align: center;
}

/* Filters Panel */
.filters-panel {
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 1rem;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.filters-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.filter-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.filter-option:hover {
  background: #f8f9fa;
}

.filter-option.active {
  background: rgba(102, 126, 234, 0.1);
}

.filter-option input[type='checkbox'],
.filter-option input[type='radio'] {
  display: none;
}

.checkbox-custom,
.radio-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #dee2e6;
  border-radius: 4px;
  position: relative;
  transition: all 0.3s ease;
}

.radio-custom {
  border-radius: 50%;
}

.filter-option.active .checkbox-custom,
.filter-option.active .radio-custom {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
}

.filter-option.active .checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
}

.filter-option.active .radio-custom::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
}

.option-label {
  flex: 1;
  font-weight: 500;
  color: #2c3e50;
  text-transform: capitalize;
}

.option-count {
  color: #6c757d;
  font-size: 0.875rem;
}

/* Rating Stars */
.stars-display {
  display: flex;
  gap: 0.125rem;
}

.star {
  color: #dee2e6;
  font-size: 1rem;
}

.star.filled {
  color: #ffc107;
}

.rating-text {
  color: #6c757d;
  font-size: 0.9rem;
  margin-left: 0.25rem;
}

/* Price Range */
.price-range {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.price-input-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.price-input-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6c757d;
}

.price-input {
  width: 100%;
  padding: 0.5rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.price-input:focus {
  outline: none;
  border-color: #667eea;
}

.price-separator {
  color: #6c757d;
  font-weight: 700;
  padding-top: 1.5rem;
}

.price-presets {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.price-preset-btn {
  padding: 0.5rem;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #495057;
  cursor: pointer;
  transition: all 0.3s ease;
}

.price-preset-btn:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.price-preset-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

/* Sort Select */
.sort-select {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  color: #2c3e50;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
}

.sort-select:focus {
  outline: none;
  border-color: #667eea;
}

/* Filter Actions */
.filter-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 2px solid #e9ecef;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-clear {
  background: white;
  color: #6c757d;
  border: 2px solid #e9ecef;
}

.btn-clear:hover {
  border-color: #dc3545;
  color: #dc3545;
}

.btn-apply {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-apply:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Active Filters */
.active-filters {
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 1rem 1.5rem;
  margin-bottom: 1rem;
}

.active-filters-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.active-filters-label {
  font-weight: 700;
  color: #2c3e50;
  font-size: 0.95rem;
}

.active-filters-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  flex: 1;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-tag:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.tag-remove {
  background: none;
  border: none;
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

.clear-all-btn {
  background: none;
  border: none;
  color: #dc3545;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  font-size: 0.9rem;
}

.clear-all-btn:hover {
  color: #c82333;
}

/* Results Info */
.results-info {
  padding: 1rem 0;
}

.results-count {
  color: #6c757d;
  font-size: 0.95rem;
}

.results-count strong {
  color: #2c3e50;
  font-weight: 700;
}

/* Responsive Design */
@media (max-width: 992px) {
  .filters-container {
    grid-template-columns: 1fr;
  }

  .filter-actions {
    grid-column: 1;
  }
}

@media (max-width: 768px) {
  .search-container {
    flex-direction: column;
  }

  .filter-toggle-btn {
    width: 100%;
    justify-content: center;
  }

  .filters-panel {
    padding: 1.5rem;
  }

  .price-presets {
    grid-template-columns: 1fr;
  }

  .filter-actions {
    flex-direction: column;
  }

  .filter-actions .btn {
    width: 100%;
  }

  .active-filters-container {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
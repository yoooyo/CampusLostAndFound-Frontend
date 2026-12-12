<script setup>
import { ref, onMounted } from 'vue'
import api from '../api/axios'

const items = ref([])
const keyword = ref('')
const category = ref('')
const message = ref('')

const categories = [
  'Electronics',
  'Clothing',
  'Books',
  'Bags',
  'Keys',
  'Other'
]

async function loadItems() {
  message.value = ''

  try {
    const params = {}

    if (keyword.value.trim()) {
      params.keyword = keyword.value.trim()
    }

    if (category.value) {
      params.category = category.value
    }

    const response = await api.get('/items', {
      params: params
    })

    items.value = response.data

  } catch (error) {
    message.value = 'Failed to load items.'
  }
}

function resetSearch() {
  keyword.value = ''
  category.value = ''
  loadItems()
}

onMounted(loadItems)
</script>

<template>
  <div class="home-page">

    <section class="hero">
      <h1>Campus Lost & Found</h1>
      <p>
        Find your lost belongings or help others
        find their missing items.
      </p>

      <RouterLink to="/post-item" class="post-button">
        Post an Item
      </RouterLink>
    </section>

    <section class="search-section">

      <h2>Search Items</h2>

      <form
        class="search-form"
        @submit.prevent="loadItems"
      >
        <input
          v-model="keyword"
          type="text"
          placeholder="Search by item name..."
        />

        <select v-model="category">
          <option value="">All Categories</option>

          <option
            v-for="cat in categories"
            :key="cat"
            :value="cat"
          >
            {{ cat }}
          </option>
        </select>

        <button type="submit">Search</button>

        <button
          type="button"
          class="reset-button"
          @click="resetSearch"
        >
          Reset
        </button>
      </form>

    </section>

    <section class="items-section">

      <h2>All Items ({{ items.length }})</h2>

      <p v-if="message" class="error-message">
        {{ message }}
      </p>

      <p
        v-else-if="items.length === 0"
        class="empty-message"
      >
        No items found.
      </p>

      <div v-else class="item-grid">

        <div
          v-for="item in items"
          :key="item.id"
          class="item-card"
        >

          <div class="item-header">
            <h3>{{ item.name }}</h3>

            <span
              class="status"
              :class="item.status.toLowerCase()"
            >
              {{ item.status }}
            </span>
          </div>

          <p>
            <strong>Type:</strong> {{ item.type }}
          </p>

          <p>
            <strong>Category:</strong> {{ item.category }}
          </p>

          <p>
            <strong>Location:</strong> {{ item.location }}
          </p>

          <p>
            <strong>Date:</strong> {{ item.itemDate }}
          </p>

          <p class="description">
            {{ item.description }}
          </p>
          <RouterLink
            :to="'/items/' + item.id"
            class="details-button"
            >
            View Details
          </RouterLink>

          <p class="posted-by">
            Posted by: {{ item.user?.name }}
          </p>

        </div>

      </div>

    </section>

  </div>
</template>

<style scoped>
.hero {
  background-color: #183b56;
  color: white;
  text-align: center;
  padding: 45px 20px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.hero h1 {
  color: white;
  font-size: 36px;
  margin-top: 0;
}

.hero p {
  font-size: 17px;
  margin-bottom: 30px;
}

.post-button {
  display: inline-block;
  background-color: white;
  color: #183b56;
  text-decoration: none;
  font-weight: bold;
  padding: 12px 22px;
  border-radius: 5px;
}

.post-button:hover {
  background-color: #e3f2fd;
}

.search-section {
  background-color: white;
  padding: 25px;
  border-radius: 10px;
  margin-bottom: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.search-section h2 {
  margin-top: 0;
}

.search-form {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.search-form input {
  flex: 2;
  min-width: 200px;
}

.search-form select {
  flex: 1;
  min-width: 150px;
}

.reset-button {
  background-color: #6c757d;
}

.reset-button:hover {
  background-color: #555;
}

.item-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.item-card {
  background-color: white;
  padding: 22px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.item-header h3 {
  color: #183b56;
  margin-top: 0;
  margin-bottom: 10px;
}

.status {
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: bold;
}

.lost {
  background-color: #fde2e2;
  color: #b91c1c;
}

.found {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.resolved,
.returned {
  background-color: #dcfce7;
  color: #15803d;
}

.description {
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.posted-by {
  border-top: 1px solid #eee;
  padding-top: 12px;
  color: #777;
  font-size: 13px;
}

.empty-message {
  text-align: center;
  padding: 30px;
  color: #777;
}

.error-message {
  color: red;
}

.details-button {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 18px;
  background-color: #183b56;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}

.details-button:hover {
  background-color: #2563eb;
}
</style>

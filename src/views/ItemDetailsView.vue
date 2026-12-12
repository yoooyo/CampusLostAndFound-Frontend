<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api/axios'

const route = useRoute()
const router = useRouter()

const item = ref(null)
const message = ref('')
const loading = ref(true)

async function loadItem() {
  try {
    const response = await api.get(
      '/items/' + route.params.id
    )

    item.value = response.data

  } catch (error) {
    message.value = 'Failed to load item details.'
  } finally {
    loading.value = false
  }
}

onMounted(loadItem)
</script>

<template>
  <div class="details-card">

    <h1>Item Details</h1>

    <p v-if="loading">Loading...</p>

    <p v-else-if="message" class="error-message">
      {{ message }}
    </p>

    <div v-else-if="item">

      <div class="item-header">
        <h2>{{ item.name }}</h2>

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

      <hr />

      <h3>Description</h3>

      <p class="description">
        {{ item.description }}
      </p>

      <hr />

      <h3>Posted By</h3>

      <p>
        {{ item.user?.name }}
      </p>

    </div>

    <button
      class="back-button"
      @click="router.push('/')"
    >
      Back to Home
    </button>

  </div>
</template>

<style scoped>
.details-card {
  max-width: 750px;
  margin: 20px auto;
  padding: 30px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 30px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.status {
  padding: 6px 12px;
  border-radius: 5px;
  font-size: 14px;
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
  line-height: 1.6;
  overflow-wrap: anywhere;
}

hr {
  border: none;
  border-top: 1px solid #eee;
  margin: 25px 0;
}

.back-button {
  margin-top: 20px;
}

.error-message {
  color: red;
}
</style>

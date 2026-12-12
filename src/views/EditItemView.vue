<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '../api/axios'

const router = useRouter()
const route = useRoute()

const id = route.params.id

const name = ref('')
const category = ref('')
const location = ref('')
const itemDate = ref('')
const description = ref('')
const type = ref('')
const message = ref('')
const loading = ref(true)
const ready = ref(false)

const categories = [
  'Electronics',
  'Clothing',
  'Books',
  'Bags',
  'Keys',
  'Other'
]

async function loadItem() {
  try {
    const userResponse = await api.get('/users/me')
    const response = await api.get('/items/' + id)

    const item = response.data

    if (item.user?.id !== userResponse.data.id) {
      alert('You can only edit your own posts.')
      router.push('/my-posts')
      return
    }

    name.value = item.name
    category.value = item.category
    location.value = item.location
    itemDate.value = item.itemDate
    description.value = item.description
    type.value = item.type

    ready.value = true

  } catch (error) {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      alert('Please login first.')
      router.push('/login')
    } else {
      message.value = 'Failed to load item.'
    }
  } finally {
    loading.value = false
  }
}

async function updateItem() {
  message.value = ''

  if (!ready.value) {
    return
  }

  if (
    !name.value.trim() ||
    !category.value ||
    !location.value.trim() ||
    !itemDate.value ||
    !description.value.trim()
  ) {
    message.value = 'Please fill in all fields.'
    return
  }

  try {
    await api.put('/items/' + id, {
      name: name.value.trim(),
      category: category.value,
      location: location.value.trim(),
      itemDate: itemDate.value,
      description: description.value.trim(),
      type: type.value
    })

    alert('Item updated successfully!')

    router.push('/my-posts')

  } catch (error) {
    message.value =
      error.response?.data?.message ||
      'Failed to update item.'
  }
}

onMounted(loadItem)
</script>

<template>
  <div class="edit-card">

    <h1>Edit Item</h1>

    <p class="subtitle">
      Update your lost or found item.
    </p>

    <p v-if="loading">Loading...</p>

    <form
      v-if="ready"
      @submit.prevent="updateItem"
    >

      <div class="form-group">
        <label>Item Type</label>
        <input v-model="type" type="text" disabled />
      </div>

      <div class="form-group">
        <label>Item Name</label>
        <input v-model="name" type="text" required />
      </div>

      <div class="form-group">
        <label>Category</label>

        <select v-model="category" required>
          <option
            v-for="cat in categories"
            :key="cat"
            :value="cat"
          >
            {{ cat }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label>Location</label>
        <input v-model="location" type="text" required />
      </div>

      <div class="form-group">
        <label>Date</label>
        <input v-model="itemDate" type="date" required />
      </div>

      <div class="form-group">
        <label>Description</label>

        <textarea
          v-model="description"
          rows="5"
          required
        ></textarea>
      </div>

      <div class="form-buttons">
        <button type="submit">
          Save Changes
        </button>

        <button
          type="button"
          class="cancel-button"
          @click="router.push('/my-posts')"
        >
          Cancel
        </button>
      </div>

    </form>

    <p v-if="message" class="error-message">
      {{ message }}
    </p>

  </div>
</template>

<style scoped>
.edit-card {
  max-width: 650px;
  margin: 20px auto;
  padding: 30px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  margin-bottom: 10px;
}

.subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

input:disabled {
  background-color: #eee;
  color: #777;
}

textarea {
  resize: vertical;
}

.form-buttons {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.form-buttons button {
  flex: 1;
}

.cancel-button {
  background-color: #6c757d;
}

.cancel-button:hover {
  background-color: #555;
}

.error-message {
  color: red;
  font-size: 14px;
}
</style>

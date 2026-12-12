<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

const name = ref('')
const category = ref('')
const location = ref('')
const itemDate = ref('')
const description = ref('')
const type = ref('Lost')
const message = ref('')

const categories = [
  'Electronics',
  'Clothing',
  'Books',
  'Bags',
  'Keys',
  'Other'
]

async function checkLogin() {
  try {
    await api.get('/users/me')
  } catch (error) {
    alert('Please login first.')
    router.push('/login')
  }
}

async function postItem() {
  message.value = ''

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
    await api.post('/items', {
      name: name.value.trim(),
      category: category.value,
      location: location.value.trim(),
      itemDate: itemDate.value,
      description: description.value.trim(),
      type: type.value
    })

    alert('Item posted successfully!')

    router.push('/')

  } catch (error) {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      alert('Please login first.')
      router.push('/login')
    } else {
      message.value =
        error.response?.data?.message ||
        'Failed to post item.'
    }
  }
}

onMounted(checkLogin)
</script>

<template>
  <div class="post-card">

    <h1>Post an Item</h1>

    <p class="subtitle">
      Report a lost or found item on campus.
    </p>

    <form @submit.prevent="postItem">

      <div class="form-group">
        <label>Item Type</label>

        <div class="radio-group">
          <label class="radio-option">
            <input
              v-model="type"
              type="radio"
              value="Lost"
            />
            Lost Item
          </label>

          <label class="radio-option">
            <input
              v-model="type"
              type="radio"
              value="Found"
            />
            Found Item
          </label>
        </div>
      </div>

      <div class="form-group">
        <label>Item Name</label>
        <input
          v-model="name"
          type="text"
          placeholder="Enter item name"
          required
        />
      </div>

      <div class="form-group">
        <label>Category</label>

        <select v-model="category" required>
          <option value="" disabled>
            Select a category
          </option>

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
        <input
          v-model="location"
          type="text"
          placeholder="Where was the item lost or found?"
          required
        />
      </div>

      <div class="form-group">
        <label>Date</label>
        <input
          v-model="itemDate"
          type="date"
          required
        />
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea
          v-model="description"
          rows="5"
          placeholder="Describe the item..."
          required
        ></textarea>
      </div>

      <p v-if="message" class="error-message">
        {{ message }}
      </p>

      <div class="form-buttons">
        <button type="submit">
          Post Item
        </button>

        <button
          type="button"
          class="cancel-button"
          @click="router.push('/')"
        >
          Cancel
        </button>
      </div>

    </form>

  </div>
</template>

<style scoped>
.post-card {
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

.radio-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #f4f6f9;
  padding: 12px 18px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: normal;
}

.radio-option input {
  width: auto;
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

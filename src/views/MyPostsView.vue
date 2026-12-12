<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

const items = ref([])
const message = ref('')
const loading = ref(true)

async function loadMyPosts() {
  message.value = ''
  loading.value = true

  try {
    const response = await api.get('/items/my')

    items.value = response.data

  } catch (error) {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      alert('Please login first.')
      router.push('/login')
    } else {
      message.value = 'Failed to load your posts.'
    }
  } finally {
    loading.value = false
  }
}



async function deleteItem(id) {
  const confirmed = confirm(
    'Are you sure you want to delete this item?'
  )

  if (!confirmed) {
    return
  }

  try {
    await api.delete('/items/' + id)

    alert('Item deleted successfully!')

    await loadMyPosts()

  } catch (error) {
    alert(
      error.response?.data?.message ||
      'Failed to delete item.'
    )
  }
}


async function updateStatus(item) {
  const newStatus =
    item.type === 'Lost' ? 'Resolved' : 'Returned'

  const confirmed = confirm(
    'Mark this item as ' + newStatus + '?'
  )

  if (!confirmed) {
    return
  }

  try {
    await api.patch('/items/' + item.id + '/status', {
      status: newStatus
    })

    alert('Status updated successfully!')

    await loadMyPosts()

  } catch (error) {
    alert(
      error.response?.data?.message ||
      'Failed to update status.'
    )
  }
}


onMounted(loadMyPosts)
</script>

<template>
  <div class="my-posts-page">

    <div class="page-header">
      <div>
        <h1>My Posts</h1>
        <p>View and manage your lost and found items.</p>
      </div>

      <button @click="router.push('/post-item')">
        + New Post
      </button>
    </div>

    <h2>My Items ({{ items.length }})</h2>

    <p v-if="loading" class="empty-message">
      Loading...
    </p>

    <p v-else-if="message" class="error-message">
      {{ message }}
    </p>

    <div
      v-else-if="items.length === 0"
      class="empty-message"
    >
      <h3>You have no posts yet.</h3>

      <p>Post a lost or found item to get started.</p>

      <button @click="router.push('/post-item')">
        Post an Item
      </button>
    </div>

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

        
        <div class="item-actions">

        <button
            class="edit-button"
            @click="router.push('/edit-item/' + item.id)"
        >
            Edit
        </button>

        <button
            class="delete-button"
            @click="deleteItem(item.id)"
        >
            Delete
        </button>

        <button
            v-if="item.status === 'Lost' ||
                item.status === 'Found'"
            class="status-button"
            @click="updateStatus(item)"
        >
            {{ item.type === 'Lost'
            ? 'Mark as Resolved'
            : 'Mark as Returned' }}
        </button>

        </div>


      </div>

    </div>

  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

.page-header h1 {
  margin-bottom: 8px;
}

.page-header p {
  color: #666;
  margin-top: 0;
}

.item-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.item-card {
  background-color: white;
  padding: 25px;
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

.empty-message {
  background-color: white;
  text-align: center;
  padding: 40px;
  border-radius: 10px;
  color: #777;
}

.empty-message button {
  margin-top: 10px;
}

.error-message {
  color: red;
}

.item-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  border-top: 1px solid #eee;
  padding-top: 15px;
  margin-top: 20px;
}

.edit-button {
  background-color: #2563eb;
}

.edit-button:hover {
  background-color: #1d4ed8;
}

.delete-button {
  background-color: #dc3545;
  color: white;
}

.delete-button:hover {
  background-color: #b02a37;
}

.status-button {
  background-color: #16a34a;
  color: white;
}

.status-button:hover {
  background-color: #15803d;
}
</style>

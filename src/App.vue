
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import api from './api/axios'

const router = useRouter()
const user = ref(null)

async function checkLogin() {
  try {
    const response = await api.get('/users/me')

    user.value = response.data

    localStorage.setItem(
      'user',
      JSON.stringify(user.value)
    )

  } catch (error) {
    user.value = null
    localStorage.removeItem('user')
  }
}

async function logout() {
  try {
    await api.post('/users/logout')

    localStorage.removeItem('user')
    user.value = null

    alert('Logout successful!')

    router.push('/login')

  } catch (error) {
    alert('Logout failed.')
  }
}

onMounted(() => {
  checkLogin()
  window.addEventListener('auth-change', checkLogin)
})

onUnmounted(() => {
  window.removeEventListener('auth-change', checkLogin)
})
</script>

<template>
  <div class="app">
    <header class="navbar">
      <div class="nav-container">

        <RouterLink to="/" class="logo">
          Campus Lost & Found
        </RouterLink>

        <nav class="nav-links">

          <RouterLink to="/">Home</RouterLink>

          <template v-if="user">

            <RouterLink to="/post-item">
              Post Item
            </RouterLink>

            <RouterLink to="/my-posts">
              My Posts
            </RouterLink>

            <span class="welcome-user">
              Welcome, {{ user.name }}
            </span>

            <button
              class="logout-button"
              @click="logout"
            >
              Logout
            </button>

          </template>

          <template v-else>

            <RouterLink to="/login">
              Login
            </RouterLink>

            <RouterLink to="/register">
              Register
            </RouterLink>

          </template>

        </nav>
      </div>
    </header>

    <main class="container">
      <RouterView />
    </main>

    <footer class="footer">
      <p>© 2026 Campus Lost & Found</p>
      <p>CSIS 3275 Software Engineering Project</p>
    </footer>
  </div>
</template>


<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6f9;
  color: #333;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Navigation Bar */
.navbar {
  background-color: #183b56;
  color: white;
  padding: 20px 0;
}

.nav-container {
  max-width: 1200px;
  margin: auto;
  padding: 0 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 16px;
  padding-bottom: 5px;
}

.nav-links a:hover {
  color: #90caf9;
}

.nav-links a.router-link-exact-active {
  color: #90caf9;
  border-bottom: 2px solid #90caf9;
}

/* Main Content */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 30px auto;
  padding: 20px;
  flex: 1;
}

h1, h2 {
  color: #183b56;
}

/* Buttons */
button {
  background-color: #183b56;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 10px 18px;
  cursor: pointer;
  font-size: 15px;
}

button:hover {
  background-color: #285a80;
}

/* Form Elements */
input, select, textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 15px;
  font-family: inherit;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

/* Footer */
.footer {
  background-color: #183b56;
  color: white;
  text-align: center;
  padding: 15px;
  font-size: 14px;
}

.footer p {
  margin: 5px;
}

.nav-links {
  align-items: center;
}

.welcome-user {
  color: #90caf9;
  font-size: 15px;
}

.logout-button {
  background-color: #dc3545;
  color: white;
  padding: 8px 15px;
}

.logout-button:hover {
  background-color: #b02a37;
}

</style>

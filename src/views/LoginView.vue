<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

const email = ref('')
const password = ref('')
const message = ref('')

async function login() {
  message.value = ''

  if (!email.value.trim() || !password.value) {
    message.value = 'Please enter email and password.'
    return
  }

  try {
    const response = await api.post('/users/login', {
      email: email.value,
      password: password.value
    })

    const user = {
      id: response.data.id,
      name: response.data.name,
      email: response.data.email
    }

    localStorage.setItem('user', JSON.stringify(user))
    window.dispatchEvent(new Event('auth-change'))

    alert('Login successful!')

    router.push('/')

  } catch (error) {
    message.value =
      error.response?.data?.message ||
      'Invalid email or password.'
  }
}
</script>

<template>
  <div class="login-card">
    <h1>Login</h1>

    <p class="subtitle">
      Welcome back to Campus Lost & Found.
    </p>

    <form @submit.prevent="login">

      <div class="form-group">
        <label>Email</label>
        <input
          v-model="email"
          type="email"
          placeholder="Enter your email"
          required
        />
      </div>

      <div class="form-group">
        <label>Password</label>
        <input
          v-model="password"
          type="password"
          placeholder="Enter your password"
          required
        />
      </div>

      <p v-if="message" class="error-message">
        {{ message }}
      </p>

      <button type="submit" class="login-button">
        Login
      </button>

    </form>

    <p class="register-link">
      Don't have an account?
      <RouterLink to="/register">Register</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.login-card {
  max-width: 450px;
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
  margin-bottom: 25px;
}

.form-group {
  margin-bottom: 18px;
}

.login-button {
  width: 100%;
  margin-top: 10px;
}

.error-message {
  color: red;
  font-size: 14px;
}

.register-link {
  text-align: center;
  margin-top: 20px;
}

.register-link a {
  color: #183b56;
  font-weight: bold;
}
</style>

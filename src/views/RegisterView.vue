<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const message = ref('')

async function register() {
  message.value = ''

  if (!name.value.trim() || !email.value.trim() || !password.value) {
    message.value = 'Please fill in all fields.'
    return
  }

  if (password.value !== confirmPassword.value) {
    message.value = 'Passwords do not match.'
    return
  }

  try {
    await api.post('/users/register', {
      name: name.value,
      email: email.value,
      password: password.value
    })

    alert('Registration successful!')
    router.push('/login')

  } catch (error) {
    message.value =
      error.response?.data?.message || 'Registration failed.'
  }
}
</script>

<template>
  <div class="register-card">
    <h1>Create an Account</h1>
    <p class="subtitle">
      Join Campus Lost & Found.
    </p>

    <form @submit.prevent="register">

      <div class="form-group">
        <label>Full Name</label>
        <input
          v-model="name"
          type="text"
          placeholder="Enter your name"
          required
        />
      </div>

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

      <div class="form-group">
        <label>Confirm Password</label>
        <input
          v-model="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          required
        />
      </div>

      <p v-if="message" class="error-message">
        {{ message }}
      </p>

      <button type="submit" class="register-button">
        Register
      </button>

    </form>

    <p class="login-link">
      Already have an account?
      <RouterLink to="/login">Login</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.register-card {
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

.register-button {
  width: 100%;
  margin-top: 10px;
}

.error-message {
  color: red;
  font-size: 14px;
}

.login-link {
  text-align: center;
  margin-top: 20px;
}

.login-link a {
  color: #183b56;
  font-weight: bold;
}
</style>

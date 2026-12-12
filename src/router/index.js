import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PostItemView from '../views/PostItemView.vue'
import MyPostsView from '../views/MyPostsView.vue'
import EditItemView from '../views/EditItemView.vue'
import ItemDetailsView from '../views/ItemDetailsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/items/:id',
      name: 'item-details',
      component: ItemDetailsView
    },
    {
      path: '/edit-item/:id',
      name: 'edit-item',
      component: EditItemView
    },
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView
    },
    {
      path: '/post-item',
      name: 'post-item',
      component: PostItemView
    },
    {
      path: '/my-posts',
      name: 'my-posts',
      component: MyPostsView
    }
  ]
})

export default router

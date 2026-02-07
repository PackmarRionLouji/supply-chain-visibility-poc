import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import ShipmentTracking from '../views/ShipmentTracking.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
  },
  {
    path: '/shipment/:id',
    name: 'ShipmentTracking',
    component: ShipmentTracking,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

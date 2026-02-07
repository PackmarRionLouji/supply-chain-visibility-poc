<template>
  <div class="dashboard">
    <el-card>
      <h2>Track Shipment</h2>
      <el-form @submit.prevent="trackShipment">
        <el-form-item label="Tracking Number">
          <el-input v-model="trackingNumber" placeholder="Enter tracking number" />
        </el-form-item>
        <el-form-item label="Carrier">
          <el-select v-model="carrier" placeholder="Select carrier">
            <el-option label="FedEx" value="fedex" />
            <el-option label="UPS" value="ups" />
            <el-option label="DHL" value="dhl" />
          </el-select>
        </el-form-item>
        <el-button type="primary" @click="trackShipment">Track</el-button>
      </el-form>
    </el-card>

    <el-card class="mt-20">
      <h2>Recent Shipments</h2>
      <div v-if="loading">Loading...</div>
      <div v-else-if="error">{{ error }}</div>
      <el-table v-else :data="recentShipments" style="width: 100%">
        <el-table-column prop="tracking_number" label="Tracking #" />
        <el-table-column prop="carrier" label="Carrier" />
        <el-table-column prop="status" label="Status">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="current_location" label="Location" />
        <el-table-column label="Actions">
          <template #default="{ row }">
            <el-button size="small" @click="viewShipment(row.id)">View</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const trackingNumber = ref('')
const carrier = ref('')
const recentShipments = ref([])
const loading = ref(true)
const error = ref('')

const trackShipment = async () => {
  try {
    const response = await axios.post('/api/shipments', {
      tracking_number: trackingNumber.value,
      carrier: carrier.value,
      origin: 'New York, NY',
      destination: 'Los Angeles, CA',
      estimated_delivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    })
    router.push(`/shipment/${response.data.id}`)
  } catch (error) {
    console.error('Error tracking shipment:', error)
  }
}

const viewShipment = (id) => {
  router.push(`/shipment/${id}`)
}

const getStatusType = (status) => {
  const types = {
    in_transit: 'primary',
    delivered: 'success',
    delayed: 'warning',
    exception: 'danger',
  }
  return types[status] || 'info'
}

onMounted(async () => {
  try {
    loading.value = true
    const response = await axios.get('/api/shipments')
    recentShipments.value = response.data
  } catch (err) {
    console.error('Error loading shipments:', err)
    error.value = 'Failed to load shipments. Backend may not be running.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}
.mt-20 {
  margin-top: 20px;
}
</style>

<template>
  <div class="shipment-tracking">
    <Card v-if="shipment">
      <div class="shipment-header">
        <h2>Tracking: {{ shipment.tracking_number }}</h2>
        <Tag :type="getStatusType(shipment.status)">{{ shipment.status }}</Tag>
      </div>

      <Row :gutter="20" class="mt-20">
        <Col :span="12">
          <div class="info-box">
            <h3>Shipment Details</h3>
            <p><strong>Carrier:</strong> {{ shipment.carrier }}</p>
            <p><strong>Origin:</strong> {{ shipment.origin }}</p>
            <p><strong>Destination:</strong> {{ shipment.destination }}</p>
            <p><strong>Current Location:</strong> {{ shipment.current_location || 'N/A' }}</p>
          </div>
        </Col>
        <Col :span="12">
          <div class="info-box">
            <h3>ETA Information</h3>
            <p><strong>Estimated Delivery:</strong> {{ formatDate(shipment.estimated_delivery) }}</p>
            <p v-if="shipment.eta_confidence">
              <strong>Confidence:</strong> {{ (shipment.eta_confidence * 100).toFixed(0) }}%
            </p>
            <Progress 
              v-if="shipment.eta_confidence" 
              :percentage="shipment.eta_confidence * 100" 
              :color="getConfidenceColor(shipment.eta_confidence)"
            />
          </div>
        </Col>
      </Row>

      <Card class="mt-20">
        <h3>Tracking Events</h3>
        <Timeline>
          <TimelineItem
            v-for="event in events"
            :key="event.id"
            :timestamp="formatDate(event.event_time)"
            placement="top"
          >
            <Card>
              <h4>{{ event.event_type }}</h4>
              <p>{{ event.description }}</p>
              <p><strong>Location:</strong> {{ event.location }}</p>
            </Card>
          </TimelineItem>
        </Timeline>
      </Card>

      <Button type="primary" class="mt-20" @click="startTracking">
        Start Real-time Tracking
      </Button>
    </Card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const shipment = ref(null)
const events = ref([])
let ws = null

const loadShipment = async () => {
  const response = await axios.get(`/api/shipments/${route.params.id}`)
  shipment.value = response.data
}

const loadEvents = async () => {
  const response = await axios.get(`/api/shipments/${route.params.id}/events`)
  events.value = response.data
}

const startTracking = async () => {
  console.log('Starting tracking...')
  try {
    await axios.post(`/api/shipments/${route.params.id}/track`, {}, {
      headers: { 'Content-Type': 'application/json' }
    })
    console.log('Tracking started, connecting WebSocket...')
    connectWebSocket()
  } catch (error) {
    console.error('Failed to start tracking:', error)
  }
}

const connectWebSocket = () => {
  const wsUrl = `ws://localhost:3000/ws/shipments/${route.params.id}`
  console.log('Connecting to WebSocket:', wsUrl)
  ws = new WebSocket(wsUrl)
  
  ws.onopen = () => {
    console.log('WebSocket connected')
  }
  
  ws.onmessage = (event) => {
    console.log('WebSocket message received:', event.data)
    const data = JSON.parse(event.data)
    
    if (data.type === 'tracking_event') {
      events.value.unshift(data.data)
    } else if (data.type === 'eta_update') {
      shipment.value.estimated_delivery = data.data.eta
      shipment.value.eta_confidence = data.data.confidence
    }
  }
  
  ws.onerror = (error) => {
    console.error('WebSocket error:', error)
  }
  
  ws.onclose = () => {
    console.log('WebSocket disconnected')
  }
}

const formatDate = (date) => {
  return new Date(date).toLocaleString()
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

const getConfidenceColor = (confidence) => {
  if (confidence > 0.8) return '#67c23a'
  if (confidence > 0.5) return '#e6a23c'
  return '#f56c6c'
}

onMounted(async () => {
  await loadShipment()
  await loadEvents()
})

onUnmounted(() => {
  if (ws) ws.close()
})
</script>

<style scoped>
.shipment-tracking {
  max-width: 1200px;
  margin: 0 auto;
}
.shipment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.info-box {
  padding: 20px;
  background: #f5f7fa;
  border-radius: 4px;
}
.mt-20 {
  margin-top: 20px;
}
</style>

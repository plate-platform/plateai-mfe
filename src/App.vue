<script setup>
import { ref } from 'vue'

const aiModels = ref([
  { name: 'Code Assistant', status: 'Online', requests: '12.5K', accuracy: '96%' },
  { name: 'Security Scanner', status: 'Online', requests: '8.3K', accuracy: '94%' },
  { name: 'Performance Optimizer', status: 'Online', requests: '5.1K', accuracy: '91%' },
  { name: 'Documentation Gen', status: 'Updating', requests: '3.7K', accuracy: '89%' },
])
</script>

<template>
  <div class="plateai-container">
    <div class="header">
      <h1>🤖 PlateAI - AI-Powered Platform</h1>
      <p>Intelligent automation and insights</p>
    </div>
    
    <div class="ai-grid">
      <div v-for="model in aiModels" :key="model.name" class="ai-card">
        <div class="card-header">
          <h3>{{ model.name }}</h3>
          <span class="status-indicator" :class="model.status.toLowerCase()"></span>
        </div>
        <div class="model-stats">
          <div class="stat">
            <div class="stat-label">Status</div>
            <div class="stat-value">{{ model.status }}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Requests</div>
            <div class="stat-value">{{ model.requests }}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Accuracy</div>
            <div class="stat-value">{{ model.accuracy }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.plateai-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  padding: 2rem;
  color: white;
}

.header {
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
}

.header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.ai-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.ai-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.3rem;
}

.status-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}

.status-indicator.online {
  background: #4caf50;
  box-shadow: 0 0 8px #4caf50;
}

.status-indicator.updating {
  background: #ff9800;
  box-shadow: 0 0 8px #ff9800;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.model-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat {
  text-align: center;
}

.stat-label {
  font-size: 0.85rem;
  opacity: 0.8;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.1rem;
  font-weight: 600;
}
</style>

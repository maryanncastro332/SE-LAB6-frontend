<script setup>
import { ref } from 'vue'
import axios from 'axios'

const moodEntry = ref('')
const aiResponse = ref('')

// REPLACE THIS with your Render URL after Part 2
const API_BASE_URL = "https://your-backend-name.onrender.com" 

const submitMood = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/mood`, {
      content: moodEntry.value
    })
    aiResponse.value = response.data.message
  } catch (error) {
    console.error("Connection Error:", error)
    aiResponse.value = "Error connecting to the Backend API."
  }
}
</script>

<template>
  <div class="container">
    <h1>SE2 LAB 6: AI Wellness App</h1>
    
    <textarea v-model="moodEntry" placeholder="How are you feeling today?"></textarea>
    <br>
    <button @click="submitMood">Submit to AI</button>

    <div v-if="aiResponse" class="response-box">
      <h3>AI Feedback:</h3>
      <p>{{ aiResponse }}</p>
    </div>
  </div>
</template>

<style scoped>
.container { text-align: center; padding: 2rem; font-family: sans-serif; }
textarea { width: 80%; height: 100px; margin-bottom: 1rem; border-radius: 8px; padding: 10px; }
button { background-color: #42b883; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px; }
.response-box { margin-top: 20px; padding: 15px; border: 1px solid #ddd; background: #f9f9f9; color: #333; }
</style>
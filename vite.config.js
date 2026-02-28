import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // Standard Vite plugin for Vue

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Replace 'se2-lab6-wellness' with your actual GitHub repository name
  base: '/se2-lab6-wellness/' 
})
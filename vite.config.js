import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { PAGES_BASE } = loadEnv(mode, process.cwd(), 'PAGES_')
  const repositoryPath = PAGES_BASE?.replace(/^\/|\/$/g, '')
  return {
    base: repositoryPath ? `/${repositoryPath}/` : '/',
    plugins: [react()],
  }
})

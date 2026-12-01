import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite.
// O plugin react() habilita o Fast Refresh (recarrega a página
// mantendo o estado dos componentes durante o desenvolvimento).
export default defineConfig({
  plugins: [react()],
})
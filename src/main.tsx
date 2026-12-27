import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 새 버전이 배포되면 서비스워커가 자동으로 갱신되고 페이지를 새로고침한다.
registerSW({ immediate: true })

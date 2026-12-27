import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages는 인코딩 헤더를 보내지 않으므로,
// dist/index.html 에 UTF-8 BOM 을 추가해 브라우저가 한글을 올바르게 읽게 함
const utf8BomPlugin = {
  name: 'utf8-bom-plugin',
  closeBundle() {
    const indexPath = path.resolve('dist', 'index.html')
    if (fs.existsSync(indexPath)) {
      const content = fs.readFileSync(indexPath, 'utf-8')
      fs.writeFileSync(indexPath, '\uFEFF' + content, 'utf-8')
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // 자동 업데이트(새 서비스워커 활성화 시 자동 새로고침)를 위해
      // virtual:pwa-register로 직접 등록한다 (src/main.tsx).
      injectRegister: null,
      includeAssets: ['vite.svg'],
      manifest: {
        name: 'Srunaic 포트폴리오',
        short_name: 'Srunaic',
        description: 'Unity Client & Server Full-stack Developer Portfolio',
        theme_color: '#F7F6F2',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
    utf8BomPlugin,
  ],
  base: '/my_portfolio_website/',
})

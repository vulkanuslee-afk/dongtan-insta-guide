import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// 상대 경로('./')를 사용하면 GitHub 저장소 이름에 상관없이
// GitHub Pages 배포 시 CSS/JS 경로가 깨지지 않습니다.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});

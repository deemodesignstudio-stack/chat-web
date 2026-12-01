import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages는 https://<계정>.github.io/chat-web/ 하위 경로로 서비스하므로
// 빌드·preview에서는 base를 /chat-web/ 으로 둔다. 개발 서버(npm run dev)는 / 그대로.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/chat-web/' : '/',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
}));

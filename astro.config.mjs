import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// dev 브랜치는 GitHub Actions로 GitHub Pages(하위 경로)에 배포되고,
// main 브랜치는 Cloudflare Pages(https://하온.com)에 배포됩니다.
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  // site는 항상 운영 도메인입니다. canonical·og:url·구조화 데이터가 이 값을 기준으로 만들어지므로
  // GitHub Pages(개발) 빌드도 운영 주소를 canonical로 가리키고, 개발 빌드 자체는 noindex 처리됩니다(Layout.astro).
  site: 'https://하온.com',
  base: isGitHubPages ? '/haon_labor_web' : '/',
  // /company-overview 처럼 슬래시 없는 주소로 제공해 sitemap·canonical·내부 링크 주소를 하나로 맞춥니다.
  build: { format: 'file' },
  integrations: [tailwind()],
  output: 'static', // Cloudflare Pages는 static 모드 사용
});

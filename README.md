# 개발자 포트폴리오 (GitHub Pages)

Vite + React + TypeScript 기반의 1페이지 개발자 포트폴리오 템플릿입니다.

## 섹션 구성

- 소개
- 기술
- 프로젝트
- 연락처

## 커스터마이징

- 기본 데이터: `src/data/portfolio.json`
- 스타일: `src/index.css`
- 이력서 파일: `public/resume.pdf` (원하는 파일로 교체)

## 로컬 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## 배포

`.github/workflows/deploy.yml`에 따라 `main` 브랜치 푸시 시 GitHub Pages로 자동 배포됩니다.

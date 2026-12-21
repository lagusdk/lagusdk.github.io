# Hyeona La Portfolio

React와 Vite로 만든 개인 포트폴리오입니다. GitHub Pages에서 `main` 브랜치의 루트 폴더를 게시합니다.

## 작업하기

```sh
npm install
npm run dev
```

콘텐츠는 `app/main.jsx`, 스타일은 `app/style.css`에서 수정합니다. `images/`에는 프로젝트 이미지가 있습니다.

## 배포하기

```sh
npm run build
git add .
git commit -m "Update portfolio"
git push
```

빌드 결과인 루트의 `index.html`과 `assets/`를 소스와 함께 커밋합니다. GitHub Pages가 `main` 브랜치의 `/(root)`를 게시하므로 별도의 빌드 설정 없이 반영됩니다.

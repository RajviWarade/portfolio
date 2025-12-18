# Portfolio (Vite + React + TypeScript)

Single-page portfolio site scaffolded with Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Customize

- Update your name/links in `src/App.tsx` (search for `Rajvi`).
- Replace the placeholder projects and contact info.

## Git + demo PR workflow (for testing)

### 1) Initialize git (first time only)

```bash
git init
git add .
git commit -m "init: portfolio"
```

### 2) Set origin remote

Replace `YOUR_REMOTE_URL` with your repo URL.

```bash
git remote add origin YOUR_REMOTE_URL
git branch -M main
git push -u origin main
```

### 3) Create a demo PR

```bash
git checkout -b demo/pr-test
echo demo > DEMO_PR.txt
git add DEMO_PR.txt
git commit -m "chore: demo PR"
git push -u origin demo/pr-test
```

Then open a PR from `demo/pr-test` → `main` on GitHub/GitLab.

# Kasia Szenajch — AI Product Lab

A personal portfolio showcasing AI-native product thinking, rapid prototyping and shipped experiments.

## Stack
- Next.js 15
- React 19
- TypeScript
- Custom responsive CSS (no UI framework required)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
1. Create a new public GitHub repository (for example `ai-product-lab`).
2. Upload the contents of this folder to the repository root.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Keep the framework preset as **Next.js** and deploy.

No environment variables are required. The portfolio links to the four selected projects and their existing demos/source repositories.

## Updating project details
All project copy and links are in `app/page.tsx` in the `projects` array.

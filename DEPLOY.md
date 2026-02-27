# Deploy Semora to Vercel

## Quick Deploy

1. **Push to GitHub** (if not already)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/semora.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) → **Add New** → **Project**
   - Import your GitHub repo
   - **Framework Preset:** Other (or Vite)
   - **Root Directory:** `./` (leave default)
   - **Build & Output:** Uses `vercel.json` (no changes needed)

3. **Add Environment Variables** (Project Settings → Environment Variables)
   - `MONGODB_URI` – Your MongoDB Atlas connection string
   - `JWT_SECRET` – A strong secret for JWT signing

4. **Deploy** – Vercel will build and deploy automatically.

## Live URL

After deployment, you’ll get a URL like:
- `https://semora-v0.vercel.app` (or your project name)

## Custom Domain Suggestion

You can add a custom domain in Vercel (Project → Settings → Domains):

| Domain idea      | Use case              |
|------------------|------------------------|
| semora-school.in | Main production site   |
| semora.app       | Short branded URL      |
| school-semora.com| Alternative branding   |

## Local Test Before Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# From project root
vercel dev
```

This runs both frontend and API locally with Vercel’s routing.

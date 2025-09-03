# 🚀 Vercel Deployment Guide

## Prerequisites
1. Vercel account (free at [vercel.com](https://vercel.com))
2. GitHub account
3. Your code pushed to GitHub

## Step 1: Prepare Your Repository
1. Push your code to GitHub
2. Make sure all files are committed

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure settings:
   - **Framework Preset**: Create React App
   - **Root Directory**: `./` (root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### Option B: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: my-react-app
# - Directory: ./
```

## Step 3: Configure Environment Variables
1. Go to your Vercel project dashboard
2. Click "Settings" → "Environment Variables"
3. Add these variables:

| Name | Value |
|------|-------|
| `DATABASE_URL` | `postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require` |
| `NODE_ENV` | `production` |

## Step 4: Redeploy
After adding environment variables:
1. Go to "Deployments" tab
2. Click "Redeploy" on the latest deployment

## Step 5: Test Your Deployment
1. Visit your Vercel URL
2. Test the API endpoints:
   - `https://your-app.vercel.app/api/test`
   - `https://your-app.vercel.app/api/clients`

## Troubleshooting

### Common Issues:
1. **Build Fails**: Check that all dependencies are in `package.json`
2. **API Not Working**: Verify environment variables are set
3. **Database Connection**: Ensure Neon database is accessible

### Debug Steps:
1. Check Vercel function logs
2. Test API endpoints directly
3. Verify environment variables

## File Structure for Vercel:
```
├── api/
│   ├── clients.js
│   ├── clients/
│   │   ├── [id].js
│   │   └── search/
│   │       └── [query].js
│   └── test.js
├── src/
├── public/
├── vercel.json
├── package.json
└── README.md
```

## Environment Variables Reference:
- `DATABASE_URL`: Your Neon PostgreSQL connection string
- `NODE_ENV`: Set to `production` for Vercel

## Support:
- Vercel Docs: https://vercel.com/docs
- Neon Docs: https://neon.tech/docs

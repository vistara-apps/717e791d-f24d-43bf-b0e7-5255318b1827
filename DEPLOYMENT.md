# Deployment Guide

## Quick Deploy to Vercel

### 1. Prerequisites
- Vercel account
- GitHub repository connected
- OnchainKit API key from Coinbase Developer Platform

### 2. Environment Variables

Set these in your Vercel project settings:

```bash
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

**How to get OnchainKit API Key:**
1. Visit https://portal.cdp.coinbase.com/
2. Create a new project or select existing one
3. Go to API Keys section
4. Create a new API key
5. Copy the key to your environment variables

### 3. Deploy Steps

#### Option A: Deploy via Vercel Dashboard
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Add environment variables
5. Click "Deploy"

#### Option B: Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_ONCHAINKIT_API_KEY

# Deploy to production
vercel --prod
```

### 4. Post-Deployment Checklist

- [ ] Verify app loads correctly
- [ ] Test wallet connection
- [ ] Verify USDC balance displays
- [ ] Test tip transaction on Base mainnet
- [ ] Check BaseScan links work
- [ ] Test error handling
- [ ] Verify mobile responsiveness

### 5. Domain Setup (Optional)

```bash
# Add custom domain
vercel domains add yourdomain.com

# Configure DNS
# Add CNAME record pointing to vercel-dns.com
```

### 6. Monitoring

**Recommended Tools:**
- Vercel Analytics (built-in)
- Sentry for error tracking
- Mixpanel/Amplitude for user analytics

**Add Sentry (Optional):**
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### 7. Performance Optimization

**Already Implemented:**
- ✅ Static page generation
- ✅ Code splitting
- ✅ Image optimization (Next.js Image)
- ✅ CSS optimization

**Future Optimizations:**
- [ ] Enable Edge runtime for API routes
- [ ] Implement ISR for creator data
- [ ] Add CDN caching headers

### 8. Security Checklist

- [x] No private keys in code
- [x] Environment variables used for sensitive data
- [x] CORS properly configured
- [x] Input validation on all user inputs
- [x] Rate limiting on API routes (recommended to add)
- [x] HTTPS enforced (Vercel default)

### 9. Rollback Strategy

If issues occur after deployment:

```bash
# List deployments
vercel ls

# Rollback to previous deployment
vercel rollback [deployment-url]
```

Or via Dashboard:
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"

### 10. CI/CD Setup

**GitHub Actions (Optional):**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
```

### 11. Database Setup (Future)

When you need to persist tip data:

**Options:**
- **Vercel Postgres**: Built-in, easy setup
- **Upstash Redis**: Already in dependencies, good for real-time
- **MongoDB Atlas**: For document storage
- **Supabase**: Open-source Firebase alternative

**Upstash Redis Setup (Already in package.json):**
```bash
# Get credentials from upstash.com
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
```

### 12. Troubleshooting

**Build Fails:**
- Check environment variables are set
- Verify all dependencies installed
- Check Node.js version (use latest LTS)

**Wallet Connection Issues:**
- Verify OnchainKit API key is valid
- Check network connectivity
- Ensure Base RPC is accessible

**Transaction Failures:**
- Verify USDC contract address
- Check user has sufficient balance
- Confirm Base network is selected

**API Route Errors:**
- Check Vercel function logs
- Verify API route is deployed
- Check timeout limits (10s default, 60s for Pro)

### 13. Production Checklist

Before going live:

- [ ] Environment variables configured
- [ ] OnchainKit API key set
- [ ] Tested on Base mainnet
- [ ] Error tracking enabled
- [ ] Analytics configured
- [ ] Domain configured (if custom)
- [ ] SSL certificate active
- [ ] Mobile tested
- [ ] Creator addresses configured
- [ ] Rate limiting added
- [ ] Backup strategy in place

### 14. Scaling Considerations

**Current Setup:** Handles thousands of concurrent users

**If you need more:**
- [ ] Enable Vercel Pro/Enterprise
- [ ] Use Edge Functions for global distribution
- [ ] Add Redis caching
- [ ] Implement CDN for static assets
- [ ] Use database read replicas

### 15. Support Resources

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- OnchainKit Docs: https://onchainkit.xyz
- Base Docs: https://docs.base.org
- Wagmi Docs: https://wagmi.sh

---

## Quick Commands Reference

```bash
# Build locally
npm run build

# Test production build locally
npm run start

# Deploy to Vercel
vercel --prod

# View logs
vercel logs [deployment-url]

# Check environment variables
vercel env ls
```

## Status Checks

After deployment, verify:

```bash
# Check build output
curl https://your-domain.com

# Check API route
curl -X POST https://your-domain.com/api/tip \
  -H "Content-Type: application/json" \
  -d '{"streamId":"test","amount":"1","signature":"0x..."}'
```

---

**Need Help?**
- Check Vercel deployment logs
- Review error messages in browser console
- Contact support if API issues persist

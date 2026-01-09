# Deployment Guide - C&D Developments Website

This guide provides step-by-step instructions for deploying the C&D Developments website to Vercel.

## Prerequisites

Before deploying, ensure you have:

1. A Supabase project set up with:
   - Database migrations applied (already done)
   - Edge function deployed (already done)
   - Admin user created in Authentication

2. A Git repository containing your code (GitHub, GitLab, or Bitbucket)

3. A Vercel account (free tier is sufficient)

## Step 1: Prepare Your Repository

1. Push all code to your Git repository:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

## Step 2: Create Admin User in Supabase

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **Users**
3. Click **Add user** → **Create new user**
4. Enter email and password for your admin account
5. Click **Create user**

This account will be used to access the admin dashboard.

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New...** → **Project**
3. Import your Git repository
4. Configure the project:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   - Click **Environment Variables**
   - Add the following variables:
     ```
     NEXT_PUBLIC_SUPABASE_URL=https://zwrhjxotzbvzolvaqddd.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cmhqeG90emJ2em9sdmFxZGRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0ODgyNDEsImV4cCI6MjA4MzA2NDI0MX0.GvmwTz5GM16AVE03ura6AOHun4iiU1Dd9MycZZA6JC4
     ```
   - Select all environments (Production, Preview, Development)

6. Click **Deploy**

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts to configure your project

5. Add environment variables:
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

6. Deploy to production:
   ```bash
   vercel --prod
   ```

## Step 4: Verify Deployment

1. Once deployed, visit your Vercel URL
2. Test the following:
   - Homepage loads correctly
   - All sections are visible and properly styled
   - Quote form submission works
   - Admin login at `your-url.vercel.app/admin` works
   - Admin dashboard shows submitted applications

## Step 5: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow Vercel's instructions to update DNS records
5. Wait for DNS propagation (can take up to 48 hours)

## Testing the Application

### Test Quote Submission

1. Go to homepage
2. Scroll to "Ready to Start Your Project?" section
3. Fill out the quote form
4. Submit the form
5. Verify success message appears

### Test Admin Dashboard

1. Navigate to `your-url.vercel.app/admin`
2. Sign in with your admin credentials
3. Verify you can see submitted applications
4. Click on an application to view details
5. Try updating the status and adding admin notes
6. Verify changes are saved

## Troubleshooting

### Build Fails

- Check that all dependencies are listed in `package.json`
- Verify environment variables are set correctly
- Check build logs in Vercel dashboard for specific errors

### Authentication Not Working

- Verify Supabase URL and anon key are correct
- Check that admin user was created in Supabase
- Ensure RLS policies are enabled (they should be from migrations)

### Forms Not Submitting

- Check browser console for errors
- Verify Supabase anon key has correct permissions
- Test database connection in Supabase dashboard

### Edge Function Not Working

- Verify edge function is deployed in Supabase
- Check edge function logs in Supabase dashboard
- Ensure CORS headers are configured correctly

## Monitoring and Maintenance

### Application Monitoring

- Monitor application submissions in the admin dashboard
- Check Supabase dashboard for database usage
- Review Vercel analytics for traffic patterns

### Regular Maintenance

- Review and respond to applications within 1-2 business days
- Update application statuses as projects progress
- Periodically review and update legal pages
- Monitor for security updates in dependencies

## Support

For deployment issues or questions:
- Check Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
- Check Supabase documentation: [supabase.com/docs](https://supabase.com/docs)

## Security Checklist

Before going live, ensure:

- [ ] Admin user password is strong and secure
- [ ] Supabase RLS policies are enabled
- [ ] Environment variables are set in Vercel
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] Privacy Policy and Terms of Service are reviewed
- [ ] Edge function security is configured
- [ ] No sensitive data in client-side code

---

Your C&D Developments website is now live and ready to collect project applications!

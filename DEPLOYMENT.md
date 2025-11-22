# Deployment Guide - Barber BOZQ Web App

## Current Status
- ✅ Frontend: Completed and running
- ✅ Build: Successful
- ✅ Local Testing: Working perfectly
- ⏳ Production Deployment: Ready to deploy
- ⏳ Backend: Not required yet (static data)

## Quick Deployment Options

### Option 1: Vercel (Recommended - Fastest)

1. **Install Vercel CLI** (if not installed):
   \`\`\`bash
   npm install -g vercel
   \`\`\`

2. **Deploy**:
   \`\`\`bash
   cd /home/user/webapp
   vercel --prod
   \`\`\`

3. **Follow prompts**:
   - Set up and deploy
   - Link to existing project or create new
   - Wait for deployment to complete

4. **Get URL**: Vercel will provide production URL like:
   - `https://barber-bozq.vercel.app`

### Option 2: Netlify

1. **Install Netlify CLI**:
   \`\`\`bash
   npm install -g netlify-cli
   \`\`\`

2. **Build project**:
   \`\`\`bash
   cd /home/user/webapp
   npm run build
   \`\`\`

3. **Deploy**:
   \`\`\`bash
   netlify deploy --prod --dir=dist
   \`\`\`

4. **Authorize and follow prompts**

### Option 3: GitHub Pages

1. **Push to GitHub** (requires GitHub setup):
   \`\`\`bash
   # Setup GitHub environment first
   git remote add origin https://github.com/YOUR_USERNAME/barber-bozq.git
   git push -u origin main
   \`\`\`

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Select "Deploy from branch"
   - Choose "main" branch and "/dist" folder
   - Save

3. **Configure for SPA** (create in root):
   \`\`\`bash
   # Create .nojekyll file
   touch dist/.nojekyll
   
   # Rebuild
   npm run build
   git add dist
   git commit -m "Add build for GitHub Pages"
   git push
   \`\`\`

### Option 4: Manual Static Hosting

1. **Build the project**:
   \`\`\`bash
   npm run build
   \`\`\`

2. **Upload `dist/` folder to any static hosting**:
   - AWS S3 + CloudFront
   - DigitalOcean Spaces
   - Firebase Hosting
   - Surge.sh
   - Cloudflare Pages

## Environment Variables

Currently, no environment variables are needed as the app uses static data.

If you add backend/API integration later:
\`\`\`bash
# Create .env file (never commit this)
VITE_API_URL=https://your-api-url.com
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

## Custom Domain Setup

### For Vercel:
\`\`\`bash
vercel domains add yourdomain.com
\`\`\`

### For Netlify:
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS settings

## Performance Optimizations

Before production deployment:

1. **Image Optimization**:
   \`\`\`bash
   # Install sharp for image optimization
   npm install -D vite-plugin-imagemin
   \`\`\`

2. **Add to vite.config.js**:
   \`\`\`javascript
   import { defineConfig } from 'vite'
   import viteImagemin from 'vite-plugin-imagemin'
   
   export default defineConfig({
     plugins: [
       viteImagemin({
         gifsicle: { optimizationLevel: 7 },
         optipng: { optimizationLevel: 7 },
         mozjpeg: { quality: 80 },
       })
     ]
   })
   \`\`\`

## Monitoring & Analytics

Add Google Analytics (optional):

1. **Add to `index.html`**:
   \`\`\`html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   \`\`\`

## SEO Optimization

1. **Add meta tags** in `index.html`:
   \`\`\`html
   <meta name="description" content="Barber BOZQ - Barbershop profesional dengan layanan potong rambut terbaik" />
   <meta name="keywords" content="barbershop, potong rambut, cukur, grooming" />
   <meta property="og:title" content="Barber BOZQ - Barbershop Profesional" />
   <meta property="og:description" content="Layanan potong rambut profesional dengan harga terjangkau" />
   <meta property="og:image" content="/price-list.jpg" />
   \`\`\`

2. **Create sitemap.xml** in `public/`:
   \`\`\`xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://yourdomain.com/</loc>
       <lastmod>2025-11-22</lastmod>
       <priority>1.0</priority>
     </url>
   </urlset>
   \`\`\`

3. **Create robots.txt** in `public/`:
   \`\`\`
   User-agent: *
   Allow: /
   Sitemap: https://yourdomain.com/sitemap.xml
   \`\`\`

## Future Backend Integration (Supabase)

When you need dynamic features (booking, admin panel, etc.):

### 1. Setup Supabase Project
\`\`\`bash
# Install Supabase client
npm install @supabase/supabase-js
\`\`\`

### 2. Initialize Supabase
\`\`\`javascript
// src/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
\`\`\`

### 3. Create Database Tables
\`\`\`sql
-- Services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings table (future feature)
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_id UUID REFERENCES services(id),
  booking_date TIMESTAMP NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

### 4. Create Edge Function (Supabase)

Supabase Edge Function for booking notification:

\`\`\`bash
# Create new edge function
npx supabase functions new booking-notification
\`\`\`

**supabase/functions/booking-notification/index.ts**:
\`\`\`typescript
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const { booking_id } = await req.json()
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )
    
    // Fetch booking details
    const { data: booking } = await supabase
      .from('bookings')
      .select('*, services(*)')
      .eq('id', booking_id)
      .single()
    
    // Send notification (email/SMS/WhatsApp)
    // Implementation depends on your notification service
    
    return new Response(
      JSON.stringify({ success: true }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
\`\`\`

**Deploy Edge Function**:
\`\`\`bash
npx supabase functions deploy booking-notification
\`\`\`

### 5. Update Frontend to Use Supabase

\`\`\`javascript
// src/api.js
import { supabase } from './supabase'

export async function fetchServices() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('id')
  
  if (error) throw error
  return data
}

export async function fetchReviews() {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10)
  
  if (error) throw error
  return data
}

export async function createBooking(bookingData) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([bookingData])
    .select()
  
  if (error) throw error
  
  // Trigger edge function for notification
  await supabase.functions.invoke('booking-notification', {
    body: { booking_id: data[0].id }
  })
  
  return data[0]
}
\`\`\`

## Troubleshooting

### Build Errors
\`\`\`bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
\`\`\`

### Deployment Fails
- Check `dist/` folder exists
- Verify `package.json` build script
- Check Vercel/Netlify logs

### 404 on Routes (SPA)
Add rewrite rules for SPA:

**Vercel** (`vercel.json`):
\`\`\`json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
\`\`\`

**Netlify** (`netlify.toml`):
\`\`\`toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
\`\`\`

## Post-Deployment Checklist

- [ ] Test all pages and sections
- [ ] Verify mobile responsiveness
- [ ] Test all links (especially Google Maps)
- [ ] Check image loading
- [ ] Test navigation menu
- [ ] Verify modal functionality
- [ ] Test on different browsers
- [ ] Check console for errors
- [ ] Test performance with Lighthouse
- [ ] Setup monitoring/analytics
- [ ] Update README with production URL
- [ ] Share URL with client

## Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Supabase: https://supabase.com/docs

---

**Last Updated**: 2025-11-22

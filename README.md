# Brythiq Solution — Website

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 📁 Project Structure

```
brythiq/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── Globe3D.jsx        # Three.js 3D Globe
│   │   ├── sections/
│   │   │   ├── Hero.jsx           # Full-screen hero with globe
│   │   │   ├── About.jsx          # Company strengths
│   │   │   ├── Services.jsx       # 15 service cards with modals
│   │   │   ├── TechStack.jsx      # Technology wall
│   │   │   ├── Portfolio.jsx      # 12 projects with pagination
│   │   │   ├── Process.jsx        # 7-step timeline
│   │   │   ├── WhyUs.jsx          # Why choose us
│   │   │   ├── Testimonials.jsx   # Auto-rotating carousel
│   │   │   ├── Founder.jsx        # Founder profile
│   │   │   └── Contact.jsx        # EmailJS contact form
│   │   └── ui/
│   │       ├── Navbar.jsx         # Responsive nav
│   │       ├── Footer.jsx         # Full footer
│   │       └── WhatsAppButton.jsx # Floating WhatsApp
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html                     # SEO meta tags
├── vite.config.js
├── tailwind.config.js
└── vercel.json
```

## 📧 EmailJS Setup

1. Go to https://emailjs.com and create a free account
2. Create an Email Service (Gmail recommended)
3. Create an Email Template with these variables:
   - `{{from_name}}` — Sender name
   - `{{from_email}}` — Sender email
   - `{{phone}}` — Phone number
   - `{{company}}` — Company name
   - `{{service}}` — Service required
   - `{{budget}}` — Budget range
   - `{{message}}` — Project details
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Open `src/components/sections/Contact.jsx` and replace:
   ```js
   'YOUR_SERVICE_ID'   → your EmailJS Service ID
   'YOUR_TEMPLATE_ID'  → your EmailJS Template ID
   'YOUR_PUBLIC_KEY'   → your EmailJS Public Key
   ```

## 🌐 Deploy to Vercel

```bash
npm run build
```

Then:
1. Go to https://vercel.com
2. Import this project from GitHub
3. Vercel auto-detects Vite — just click Deploy
4. Custom domain: Add in Vercel Dashboard → Settings → Domains

## 🎨 Color Customization

Edit `tailwind.config.js`:
```js
colors: {
  primary: '#00E5FF',    // Cyan
  secondary: '#7C3AED', // Purple  
  accent: '#00FFA3',    // Green
  dark: '#050816',      // Background
}
```

## 📱 Responsive Breakpoints

- 320px - 425px: Mobile
- 768px: Tablet
- 1024px: Laptop
- 1440px: Desktop
- 1920px: Ultra-wide

## ⚡ Performance Tips

- Images: Add real screenshots to `/public/` and update Portfolio cards
- Fonts: Already preloaded via Google Fonts
- Build: `npm run build` generates optimized production bundle

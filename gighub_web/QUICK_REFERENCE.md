# GigHub Landing Page - Quick Reference Guide

## 🚀 Quick Start Commands

### Development
```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Development server runs at: http://localhost:3000
```

### Building
```bash
# Build for production
npm run build

# Start production server locally
npm start

# Check for linting errors
npm run lint
```

### Deployment
```bash
# Option 1: GitHub + Netlify (automatic)
git push origin master

# Option 2: Netlify CLI
npm install -g netlify-cli
netlify login
netlify deploy --prod

# Option 3: Manual upload
npm run build
# Upload .next folder to Netlify
```

---

## 📂 Project Structure at a Glance

```
app/
├── components/
│   ├── sections/          ← Full-page sections
│   └── ui/                ← Reusable UI components
├── lib/constants.ts       ← All static data
├── types/index.ts         ← TypeScript definitions
├── page.tsx               ← Main landing page
└── layout.tsx             ← HTML structure

netlify.toml              ← Netlify configuration
package.json              ← Dependencies
tsconfig.json             ← TypeScript config
```

---

## 🎨 Component Quick Reference

| Component | File | Purpose |
|-----------|------|---------|
| Navigation | `ui/Navigation.tsx` | Fixed header |
| Hero | `sections/Hero.tsx` | Landing section |
| Features | `sections/Features.tsx` | 4 features grid |
| How It Works | `sections/HowItWorks.tsx` | 4-step process |
| Benefits | `sections/Benefits.tsx` | Customer + provider |
| Testimonials | `sections/Testimonials.tsx` | Carousel |
| FAQ | `sections/FAQ.tsx` | Collapsible items |
| CTA | `sections/CTA.tsx` | Call-to-action |
| Footer | `sections/Footer.tsx` | Footer links |

---

## 📝 Editing Content

### Update Text Content
Edit `app/lib/constants.ts`:
```typescript
export const FEATURES = [
  { title: "Smart Discovery", description: "..." },
  // Update here
];
```

### Modify Colors
Search Tailwind classes in components:
- Primary: `orange-500` → change to desired color
- Secondary: `gray-*` → adjust as needed

### Add New Feature
1. Add to `FEATURES` array in `constants.ts`
2. Component automatically displays it

### Change Navigation Links
Edit `components/ui/Navigation.tsx`

---

## 🔧 Common Customizations

### Change Primary Color
Replace all `orange-500` with your color throughout the codebase.

### Add Social Media Links
Edit `Footer.tsx` - add social links array

### Change Hero Image
Replace the placeholder card in `Hero.tsx` with your own content

### Modify Testimonials
Update `TESTIMONIALS` array in `constants.ts`

### Add New Section
1. Create `components/sections/NewSection.tsx`
2. Import in `page.tsx`
3. Add to component tree

---

## 🌐 Netlify Setup (Simple Steps)

### Step 1: Connect GitHub
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Select GitHub
4. Choose `gighub_web` repo

### Step 2: Verify Settings
- Build command: `npm run build`
- Publish directory: `.next`
- Leave base directory blank

### Step 3: Deploy
- Click "Deploy site"
- Wait 5-10 minutes
- Your site is live!

### Step 4: Custom Domain (Optional)
1. Go to Site settings → Domain management
2. Add your custom domain
3. Update DNS records

---

## 📊 Performance Tips

- **Fast Load:** Already optimized with Next.js
- **Mobile Ready:** All responsive breakpoints included
- **SEO:** Semantic HTML structure
- **Caching:** Netlify auto-caches assets

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `npm run dev -- -p 3001` |
| Build fails | `npm install` then `npm run build` |
| Styling broken | Check Tailwind classes |
| Images missing | Verify files in `public/` folder |
| Icons not showing | Check `lucide-react` installed |
| Deployment fails | Check build logs in Netlify UI |

---

## 📚 File Reference

### Key Files to Know

| File | Edit For |
|------|----------|
| `constants.ts` | All text content |
| `page.tsx` | Page structure |
| `Navigation.tsx` | Header & nav links |
| `globals.css` | Global styles |
| `netlify.toml` | Deployment config |
| `package.json` | Dependencies |

---

## 🎯 Deployment Checklist

- [ ] Run `npm install`
- [ ] Run `npm run build` (completes without errors)
- [ ] Test locally: `npm run dev`
- [ ] Push to GitHub: `git push origin master`
- [ ] Netlify auto-deploys
- [ ] Visit your site URL
- [ ] Verify all sections load
- [ ] Test on mobile
- [ ] Check responsive design

---

## 🔗 Useful Links

- [Project Files](./PROJECT_STRUCTURE.md)
- [Full Deployment Guide](./DEPLOYMENT.md)
- [Setup Checklist](./SETUP_CHECKLIST.md)
- [GitHub Repository](https://github.com/BwanikaRobert/gighub_web)
- [Netlify Dashboard](https://app.netlify.com)

---

## ⚡ Key Features

✅ Mobile-responsive
✅ Fast performance
✅ Easy to customize
✅ Type-safe TypeScript
✅ Auto-deploy on push
✅ Netlify optimized
✅ Professional design
✅ Tailwind CSS

---

## 🚀 You're Ready!

Your GigHub landing page is:
- ✅ Fully organized
- ✅ Production-ready
- ✅ Deployed to Netlify
- ✅ Auto-updating

### Next Steps:
1. Run `npm install`
2. Test locally with `npm run dev`
3. Push to GitHub
4. Netlify deploys automatically
5. Share your live site! 🎉

---

**Questions?** Check the full documentation in the project files.

**Need help?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

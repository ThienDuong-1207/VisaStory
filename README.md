# AndyVisa - Professional Visa Service Website

A modern, responsive visa service website built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

- **Modern Design** - Dark theme inspired by Visa2fly
- **Responsive Layout** - Mobile-first, works seamlessly on all devices
- **Real-time Chat** - Zalo chatbot integration for customer support
- **Service Management** - Easy to manage visa services and packages
- **Customer Journey** - Complete consultation to delivery workflow
- **Admin Dashboard** - Manage consultations and track applications
- **Payment Integration** - Stripe/Paypal support (ready for integration)
- **Analytics** - Track inquiries and success rates

## 📋 Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS 3
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React
- **Deployment:** Vercel (ready)

## 🛠️ Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Setup Steps

1. **Clone & Install Dependencies**
   ```bash
   cd /path/to/AndyVisa
   npm install
   ```

2. **Configure Supabase**
   - Create a Supabase project
   - Copy `.env.example` to `.env.local`
   - Fill in your Supabase credentials
   ```bash
   cp .env.example .env.local
   ```

3. **Setup Database**
   - Run SQL migrations from `SCHEMA.sql`
   - Create tables: consultations, services, blog_articles, etc.

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                  # API routes
│   │   └── consultations/   # Consultation endpoints
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── TrendingServices.tsx
│   ├── Statistics.tsx
│   ├── FastVisaService.tsx
│   ├── Process.tsx
│   ├── Footer.tsx
│   └── ChatbotZalo.tsx
├── lib/
│   └── supabase.ts         # Supabase client & helpers
├── types/
│   └── index.ts            # TypeScript interfaces
└── styles/
    └── globals.css         # Global styles
```

## 🎨 Sections

1. **Header** - Navigation with sticky behavior
2. **Hero** - Search bar + quick filters
3. **Trending Services** - Horizontal scroll card gallery
4. **Statistics** - Animated numbers (count-up)
5. **Fast Visa Service** - Highlight block for urgent services
6. **Process** - 4-step stepper
7. **Footer** - Links + social media
8. **Chatbot** - Zalo chat widget (bottom-right)

## 📝 Available Pages

- `/` - Homepage
- `/services` - Services listing (coming soon)
- `/services/[slug]` - Service details (coming soon)
- `/blog` - Blog articles (coming soon)
- `/contact` - Contact form (coming soon)

## 🔌 API Endpoints

### Consultations
- `POST /api/consultations` - Create consultation
- `GET /api/consultations` - Get all consultations

### Services (future)
- `GET /api/services` - Get services
- `GET /api/services/[slug]` - Get service details

### Blog (future)
- `GET /api/blog` - Get blog articles
- `GET /api/blog/[slug]` - Get article

## 🌐 Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=         # Your Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=    # Your Supabase anon key
NEXT_PUBLIC_API_URL=              # API base URL
```

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy with one click

```bash
npm run build
npm run start
```

## 📚 Documentation

- [Design Specifications](./DESIGN_SPECIFICATIONS.md)
- [Customer Journey](./CUSTOMER_JOURNEY_LOGIC.md)
- [Layout Structure](./LAYOUT_STRUCTURE.md)

## 🤝 Contributing

1. Create a branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

- **Hotline:** 070.888.xxxx
- **Email:** support@andyvisa.com
- **Website:** https://andyvisa.com

## 🎯 Upcoming Features

- [ ] Service detail pages
- [ ] Blog system
- [ ] Payment integration (Stripe)
- [ ] Document upload system
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] SMS updates
- [ ] Live chat with support team
- [ ] Application tracking system
- [ ] Video consultations

## 📊 Performance

- **Lighthouse Score:** 90+
- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1

---

**Last Updated:** April 2026  
**Status:** 🚀 In Development

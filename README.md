# Drone Soccer Website

A modern, professional website for a Drone Soccer Team & Organization built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, sporty, and futuristic interface with blue, red, and white color scheme
- **Fully Responsive**: Mobile-first design that works perfectly on all screen sizes
- **Optimized Performance**: Built with Next.js 14 for blazing-fast page loads
- **Type-Safe**: Written in TypeScript for better code quality and developer experience
- **Professional Components**:
  - Auto-rotating hero carousel
  - Interactive navigation with dropdown menus
  - Responsive forms
  - Animated progress bars
  - Product catalog with filtering

## Pages

1. **Home** - Hero carousel with auto-rotation, quick info cards, and statistics
2. **About Drone Soccer** - Comprehensive information about the sport with mission, values, and global impact
3. **About Team** - Team member profiles and achievements
4. **Lessons** - Four training courses (General, Racing, Class 40, Class 20)
5. **Apply** - Registration form for new members
6. **Competitions** - Information about Class 40, Class 20, and Racing competitions
7. **Shop** - E-commerce product catalog with category filtering

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Orbitron (headers) & Inter (body)
- **Icons**: Heroicons (SVG)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dronsoccer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
dronsoccer/
├── app/
│   ├── about-drone-soccer/
│   │   └── page.tsx
│   ├── about-team/
│   │   └── page.tsx
│   ├── apply/
│   │   └── page.tsx
│   ├── competitions/
│   │   └── page.tsx
│   ├── lessons/
│   │   └── page.tsx
│   ├── shop/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   └── HeroCarousel.tsx
├── public/
│   └── images/
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

### Colors

The primary colors are defined in `tailwind.config.ts`:
- Blue: `#0066CC`
- Red: `#DC143C`
- White: `#FFFFFF`

### Fonts

Custom fonts are configured in `app/layout.tsx`:
- Orbitron: Used for headings and brand elements
- Inter: Used for body text

### Adding Images

To add actual images:
1. Place images in the `public/images/` directory
2. Reference them using `/images/your-image.jpg`

## Deployment

### Free (what `render.yaml` sets up)

| Part | Service | Free limit |
|---|---|---|
| Site | Render, plan Free | 750 hours a month: enough for one always-on site |
| Data | Neon Postgres | 1 GB, 100 compute-hours a month |
| Mail | Brevo | 300 mails a day |
| Keep-awake | UptimeRobot | a check every 5 minutes |

1. **Neon**: create a project in Frankfurt and copy its connection string.
2. **Brevo**: confirm the sender address, then create an API key (SMTP & API → API Keys).
3. **Render**: New → Blueprint → this repository, and fill in:
   - `DATABASE_URL` – the Neon connection string
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` – admin login; use a long, unique password
   - `NOTIFICATION_EMAIL` – receives applications and is the sender confirmed in Brevo
     (set `MAIL_FROM` as well if the sender is a different address)
   - `BREVO_API_KEY` – without it students never receive their login password
4. **UptimeRobot**: add an HTTP monitor for `https://<site>/api/health`, every 5 minutes.
   Point it at `/api/health` only: that page does not wake the database, so the free
   compute hours last the whole month.

Render may restart a Free instance at any time (about a minute offline); data is safe in Neon.
Videos cannot be uploaded in this setup: use YouTube links.

### Paid, without the limits

Change `plan` to `starter`. To keep data on a Render disk instead of Neon, add a disk, set
`DATA_DIR` to its mount path and remove `DATABASE_URL`.

### Other settings

- Custom domain: add it under **Settings → Custom Domains**, then add the environment variable
  `NEXTAUTH_URL=https://<your-domain>`. Until then the Render address is used.
- Card payments: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. Without them checkout shows "contact us".
- Gmail instead of Brevo (paid hosts only): `SMTP_EMAIL`, `SMTP_PASSWORD` (app password).
- `DEMO_CHECKOUT=true` gives any logged-in user courses without payment. Never set it in production.

### Tests

```bash
npm run build && npm test
```

## Future Enhancements

- [ ] Add backend API integration
- [ ] Implement shopping cart functionality
- [ ] Add user authentication
- [ ] Integrate payment processing
- [ ] Add real-time competition scores
- [ ] Implement blog/news section
- [ ] Add multilingual support

## License

This project is proprietary and confidential.

## Contact

For questions or support, contact: info@dronesoccer.com

---

Built with ❤️ for the Drone Soccer community

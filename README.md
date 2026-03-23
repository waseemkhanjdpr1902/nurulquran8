# NurulQuran — نور القرآن

Complete Islamic companion: Quran · Hadith · Duas · Azkar · Lessons · AI Guide · Donations

## Features
- 📖 **114 Surahs** — Full Quran with Arabic, transliteration, translation, filter by Makki/Madani
- 📜 **18 Hadiths** across 6 books (Bukhari, Muslim, Tirmidhi, Abu Dawud, Ibn Majah, Nasai)
- 🤲 **18 Daily Duas** — 11 categories (morning, evening, food, prayer, travel, hardship, forgiveness…)
- 📿 **13 Azkar** — Interactive tasbeeh counter with progress tracking
- 📚 **12 Islamic Lessons** — Aqeedah, Worship, Pillars, Character, Seerah, and more
- 🤖 **AI Islamic Guide** — Powered by Claude (optional, requires API key)
- 💳 **Razorpay Donations** — Sadaqah Jariyah (optional, requires keys)
- 🌐 **SEO Optimized** — Full metadata, Open Graph
- 📱 **Fully Responsive** — Mobile, tablet, desktop

## Quick Start

```bash
npm install
cp .env.example .env.local  # Add your optional API keys
npm run dev
```

Open http://localhost:3000

## Environment Variables (all optional)

```
ANTHROPIC_API_KEY=sk-ant-...           # For AI chat
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_...    # For donations
RAZORPAY_KEY_SECRET=...               # For donations
```

> The website works 100% without any API keys. AI chat will show a setup message, and donations will show a configuration error.

## Deploy to Vercel

1. Push to GitHub
2. Import at vercel.com/new
3. Add env variables in Project Settings (optional)
4. Deploy!

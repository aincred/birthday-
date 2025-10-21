# 🎂 Birthday Website for Baccha

A beautiful romantic two-page birthday website created with love for Baccha.

## 🌟 Features

### Page 1 - Countdown & Reveal
- **Romantic Countdown Timer**: Counts down to October 31st midnight
- **Beautiful Animations**: Floating hearts, petals, and sparkles
- **Birthday Reveal**: Magical transition when the countdown ends
- **Responsive Design**: Works perfectly on mobile and desktop

### Page 2 - Poetry & Memories Diary
- **Unique Diary Design**: 3D card effects with diary-style pages
- **Photo Gallery**: Beautiful memories with animated transitions
- **Romantic Poetry**: Heartfelt messages and poems
- **Interactive Navigation**: Manual and automatic slideshow
- **Background Music**: Ambient music toggle (ready for audio file)

## 🎨 Design Elements

### Color Palette
- Soft pink (#fce4ec)
- Lavender (#f3e5f5) 
- Cream (#fff3e0)
- Purple accents

### Typography
- **Dancing Script**: Romantic headings and poetry
- **Poppins**: Clean, modern body text

### Animations
- Framer Motion for smooth transitions
- Floating particles (hearts, petals, sparkles)
- 3D card flip effects
- Page-turning diary animations

## 🛠 Technology Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS 4** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page component
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── CountdownTimer.tsx    # Birthday countdown
│   ├── BirthdayReveal.tsx    # Birthday reveal animation
│   ├── PoetryDiary.tsx       # Poetry and memories diary
│   ├── FloatingParticles.tsx # Background animations
│   └── BackgroundMusic.tsx   # Music controls
public/
├── favicon.png               # Birthday favicon
├── hero-bg.jpg              # Hero background
└── [audio files]            # Add background music here
```

## 🎵 Music Setup

To add background music:

1. Place your audio file in the `public/` folder (e.g., `birthday-music.mp3`)
2. Uncomment the audio source in `BackgroundMusic.tsx`:
```tsx
<source src="/birthday-music.mp3" type="audio/mpeg" />
```

## 📱 Responsive Features

- Mobile-first design approach
- Touch-friendly navigation
- Adaptive layouts for all screen sizes
- Optimized animations for performance

## 🌈 Customization

### Changing Photos
Replace the image URLs in `PoetryDiary.tsx` with your own photos:

```tsx
const poetryCards: PoetryCard[] = [
  {
    id: 1,
    image: "your-photo-url-here",
    poem: "Your custom poem here",
    author: "Your name"
  },
  // ... more cards
]
```

### Modifying Poems
Update the poetry content in the `poetryCards` array to personalize the messages.

### Changing Target Date
Modify the target date in `page.tsx`:
```tsx
targetDate={new Date(new Date().getFullYear(), 9, 31)} // October 31st
```

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## 📝 License

This project was created with ❤️ for Baccha's birthday.

---

*Made with love and code* 💖# birthday-

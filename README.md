# Mental Load Clarifier 🧠✨

**Close the invisible tabs running in your mind.**

A premium web app that helps you process and resolve mental load through AI-powered conversation. Not just a to-do list or journal - it's your personal thinking partner that helps you actually close mental loops.

## 🎯 The Problem

Your brain feels full. Not from one big crisis, but from:
- Unread messages you keep remembering
- Tasks you promised to do
- Things people haven't replied to
- Emotions you've been ignoring
- Decisions you keep postponing

Most wellness apps just say: "meditate, journal, breathe." 

**We do something different**: We help you **process and close** those loops, not just write them down.

## ✨ Key Features

### 🤖 AI Processing Partner
- **Talk through your loops** with an empathetic AI
- Get **clarifying questions** that help you think
- Receive **actionable suggestions** based on your situation
- AI helps you decide: ACT, SHRINK, WAIT, or RELEASE

### 🎨 Premium, Calming UI
- Light, airy design that feels peaceful
- Smooth animations and delightful interactions
- Confetti celebrations when you close loops
- Category-based color coding
- Glassmorphic cards with floating orbs

### ⚡ Smart Features
- **Auto-save drafts** as you type
- **Keyboard shortcuts** (N for new loop, ? for help)
- **Progress tracking** with closed loop badges
- **4-step onboarding** for first-time users
- **Demo mode** - works without authentication!

### 🎭 Four Loop Categories

1. **ACT** 🔴 - Take immediate action
2. **SHRINK** 🟠 - Break into smaller steps  
3. **WAIT** 🔵 - Time or someone else needed
4. **RELEASE** 🟣 - Let it go, not worth mental space

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (optional for demo mode)

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd mental-load-clarifier

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration (optional for demo)

# Run database migrations (optional for demo)
npx prisma migrate dev

# Start development server
npm run dev
```

Visit `http://localhost:3000` - The app works immediately in demo mode!

### Optional: Enable Real AI

**Google Gemini - FREE (No credit card!):**

```bash
# 1. Get free key: https://aistudio.google.com/app/apikey
# 2. Add to .env:
GEMINI_API_KEY="your-key-here"
# 3. Restart: npm run dev
```

**Why Gemini?**
- ✨ Best for empathetic, deep conversations
- 🆓 Completely free (no credit card)
- 🧠 Great emotional understanding
- ⚡ 60 requests/minute free tier

**See [FREE_AI_SETUP.md](FREE_AI_SETUP.md) for detailed instructions.**

**Note**: The app works great in demo mode too! AI responses are intelligent fallbacks.

## 📖 How to Use

1. **Dump your thoughts** - Click "add a loop" or press `N`
2. **Process with AI** - Click the purple sparkle button on any loop
3. **Have a conversation** - AI asks clarifying questions
4. **Get recommendations** - AI suggests next steps
5. **Close the loop** - Apply the decision and free your mind

## 🏗️ Tech Stack

- **Frontend**: Next.js 14+, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js (optional - demo mode available)
- **AI**: OpenAI API (with intelligent fallbacks)
- **Icons**: Lucide React

## 🎨 Design Philosophy

- **Light & Airy**: Calming colors, soft shadows, breathing space
- **Premium Feel**: Multi-layer shadows, glassmorphism, smooth animations
- **Delightful UX**: Confetti, encouraging messages, hover effects
- **No Clutter**: Clean typography, serif headings, minimal UI

## 📁 Project Structure

```
mental-load-clarifier/
├── app/
│   ├── api/
│   │   ├── ai-process/       # AI conversation endpoint
│   │   ├── auth/              # NextAuth configuration
│   │   └── mental-loads/      # CRUD API routes
│   ├── dashboard/             # Main app interface
│   └── page.tsx               # Landing page
├── components/
│   ├── ui/                    # Base UI components
│   ├── ai-processor.tsx       # AI conversation modal
│   ├── confetti.tsx           # Celebration animation
│   ├── onboarding.tsx         # First-time user flow
│   └── keyboard-shortcuts.tsx # Help modal
├── lib/
│   ├── auth.ts                # Auth configuration
│   └── prisma.ts              # Database client
└── prisma/
    └── schema.prisma          # Database schema
```

## 🎯 Demo Mode vs Full Mode

### Demo Mode (No Setup Needed)
✅ Works immediately  
✅ All data in browser localStorage  
✅ Intelligent AI fallback responses  
✅ Perfect for testing & demos  
❌ No cross-device sync  

### Full Mode (With Setup)
✅ Real AI conversations (OpenAI)  
✅ Data saved to PostgreSQL  
✅ Cross-device sync with auth  
✅ Production-ready  

## 🎓 For Hackathon Judges

This project solves a real problem: **mental overload from unresolved thoughts**. 

**What makes it special:**
1. **AI Processing** - Not just a list, actually helps you think through loops
2. **Premium Design** - Hackathon-winning UI with attention to detail
3. **Works Immediately** - Demo mode means no setup barriers
4. **Delightful UX** - Confetti, animations, encouragement messages
5. **Real Impact** - Addresses mental clarity in the age of information overload

## 🛠️ Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database migrations
npx prisma migrate dev

# Open Prisma Studio (database GUI)
npx prisma studio
```

## 🔐 Environment Variables

See `.env.example` for all configuration options.

**Minimum required** (for demo mode): None! Just run it.

**For full features**:
- `DATABASE_URL` - PostgreSQL connection
- `NEXTAUTH_SECRET` - Auth secret key
- `OPENAI_API_KEY` - For real AI conversations

## 📝 License

MIT License - feel free to use for your projects!

## 💡 Future Ideas

- Voice input for loops
- Daily review reminders
- Loop analytics and insights
- Mobile app version
- Shared loops with trusted people
- Integration with calendar/tasks

---

**Built with calm in mind** 🌿 🧠

A calm, aesthetic web app that helps you externalize and process your unresolved mental load—the invisible background thoughts and tasks cluttering your mind.

## Vision

Your brain runs invisible tabs in the background. Jealousy. Unread messages. Forgotten promises. A messy room. Your CV needs updating. You keep remembering something you forgot to do.

Nothing individually is a crisis. Yet your brain feels full.

**Mental Load Clarifier** attacks the thing underneath the feeling: unresolved mental load.

Instead of asking "How are you feeling?" — we ask: **"What is still occupying your brain?"**

## MVP Features

- **Brain Dump**: Quickly capture thoughts without organization or judgment
- **Mental Load Tracking**: See all unresolved items in one calm interface
- **Resolve Items**: Mark tasks as complete and watch your mental load decrease
- **Categories**: Optional categorization (task, emotion, memory, etc.)
- **Clean Dashboard**: Beautiful, minimal interface with light and airy design

## Tech Stack

### Frontend
- **Next.js 14+** - React with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **shadcn/ui** - Pre-built components

### Backend
- **Next.js API Routes** - Serverless backend
- **Node.js** - JavaScript runtime
- **PostgreSQL** - Robust data persistence
- **Prisma ORM** - Type-safe database access

### Authentication
- **NextAuth.js** - OAuth & session management
- **GitHub & Google OAuth** - Easy sign-in (can be extended)

### Database
- **Prisma PostgreSQL Adapter** - Latest Prisma 7 compatibility
- **Local Prisma Dev DB** - Quick local development

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (or use Prisma dev database)

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd mental-load-clarifier
   npm install
   ```

2. **Set up environment variables** (`.env` already created):
   ```
   DATABASE_URL=<your-postgres-url>
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=<generate-a-random-secret>
   
   # Optional: Add GitHub/Google OAuth
   GITHUB_ID=<your-github-id>
   GITHUB_SECRET=<your-github-secret>
   GOOGLE_CLIENT_ID=<your-google-id>
   GOOGLE_CLIENT_SECRET=<your-google-secret>
   ```

3. **Set up database**:
   ```bash
   # For local development with Prisma's managed DB:
   npx prisma dev
   
   # Or connect your own PostgreSQL and run:
   npx prisma migrate deploy
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Sign in** using GitHub or Google OAuth (or set up email authentication).

## Project Structure

```
mental-load-clarifier/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth handlers
│   │   └── mental-loads/           # API endpoints
│   ├── dashboard/                  # Main app (protected)
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Landing page
│   └── globals.css                 # Global styles
├── components/
│   └── ui/                         # Reusable UI components
├── lib/
│   ├── auth.ts                     # NextAuth configuration
│   ├── prisma.ts                   # Prisma client
│   └── utils.ts                    # Utility functions
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── migrations/                 # Database migrations
└── public/                         # Static assets
```

## API Endpoints

### Mental Load Items

#### GET `/api/mental-loads`
Fetch all mental load items for the authenticated user.

**Response**:
```json
[
  {
    "id": "clh7x...",
    "userId": "user123",
    "title": "Haven't replied to mom's message",
    "description": "She called last Tuesday",
    "isResolved": false,
    "category": "personal",
    "createdAt": "2024-08-16T10:30:00Z",
    "resolvedAt": null
  }
]
```

#### POST `/api/mental-loads`
Create a new mental load item.

**Body**:
```json
{
  "title": "Room is messy",
  "description": "Clothes on floor, haven't vacuumed",
  "category": "task"
}
```

#### PATCH `/api/mental-loads/[id]`
Mark an item as resolved or unresolved.

**Body**:
```json
{
  "isResolved": true
}
```

#### DELETE `/api/mental-loads/[id]`
Delete a mental load item.

## Design System

### Color Palette
- **Background**: Warm white (#FAFAF8)
- **Primary**: Soft sage/mint (#C8E6C9)
- **Text**: Dark slate (#2C3E50)
- **Accent**: Gentle lavender (#E1BEE7)

### Typography
- **Font**: Geist Sans (clean, modern)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Philosophy**: Light hierarchy, plenty of whitespace

### Vibe
- Minimal and breathing
- Smooth micro-interactions
- No urgency or pressure
- Zen-like feel

## Database Schema

### User
```prisma
id              String    @id @default(cuid())
email           String    @unique
name            String?
createdAt       DateTime  @default(now())
mentalLoads     MentalLoadItem[]
```

### MentalLoadItem
```prisma
id              String    @id @default(cuid())
userId          String
title           String
description     String?
isResolved      Boolean   @default(false)
category        String?
createdAt       DateTime  @default(now())
resolvedAt      DateTime?
user            User
```

## Future Enhancements (Phase 2+)

- [ ] Actionable breakdown (turn vague worries into concrete steps)
- [ ] Priority/urgency levels
- [ ] Reflection & insights (patterns over time)
- [ ] Reminders & notifications
- [ ] Export/archive history
- [ ] Dark mode
- [ ] Mobile app
- [ ] Collaboration & sharing
- [ ] Email integration
- [ ] AI-powered insights

## Development

### Run Tests
```bash
npm run test
```

### Type Check
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

### Build for Production
```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)
1. Push your repo to GitHub
2. Connect to Vercel: https://vercel.com/new
3. Add environment variables
4. Deploy

### Other Platforms
Works on any platform that supports Node.js 18+:
- Railway
- Render
- Heroku
- AWS
- DigitalOcean

## Contributing

This is an MVP. Contributions welcome! Areas to help:
- UI/UX improvements
- Additional OAuth providers
- Mobile responsiveness
- Performance optimization
- Testing

## License

MIT - Feel free to use for personal or commercial projects.

## Support

Questions or feedback? Open an issue or reach out.

---

**Remember**: Your mental clarity matters. This app exists to help you achieve it.

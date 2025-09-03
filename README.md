# Remix & Royalty - Base Mini App

A Base mini app for creators to remix existing audio and video content with automated royalty distribution to original rights holders.

## Features

### 🎵 AI-Powered Content Remixing
- Select, trim, and splice audio/video segments
- AI-generated remix suggestions
- Real-time preview and editing
- Audio transcription for content discovery

### 💰 Royalty Tracking & Distribution
- Automated royalty calculations
- Smart contract-based payouts
- Real-time earnings tracking
- Transparent revenue sharing

### 📚 Content Library Integration
- Curated library of royalty-cleared content
- Search and filter capabilities
- Audio and video content support
- Artist and licensing information

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base (via OnchainKit), Wagmi, Viem
- **Backend**: Supabase for data management
- **AI**: OpenAI/OpenRouter for remix suggestions
- **Storage**: Pinata IPFS for decentralized content storage
- **Animations**: Framer Motion

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd remix-royalty-miniapp
   npm install
   ```

2. **Environment Setup**
   Copy `.env.local.example` to `.env.local` and fill in your API keys:
   ```bash
   cp .env.local.example .env.local
   ```

3. **Required API Keys**
   - OnchainKit API key for Base integration
   - Supabase URL and anon key for database
   - OpenAI/OpenRouter API key for AI features
   - Pinata JWT for IPFS storage

4. **Database Setup**
   Set up the following tables in Supabase:
   
   ```sql
   -- Users table
   CREATE TABLE users (
     userId TEXT PRIMARY KEY,
     walletAddress TEXT NOT NULL,
     createdAt TIMESTAMP DEFAULT NOW()
   );

   -- Original content table
   CREATE TABLE original_content (
     contentId TEXT PRIMARY KEY,
     title TEXT NOT NULL,
     artistInfo TEXT NOT NULL,
     licensingUrl TEXT,
     rightsHolderWallet TEXT NOT NULL,
     contentUrl TEXT NOT NULL,
     contentType TEXT CHECK (contentType IN ('audio', 'video')),
     duration INTEGER NOT NULL,
     thumbnailUrl TEXT
   );

   -- Remixes table
   CREATE TABLE remixes (
     remixId TEXT PRIMARY KEY,
     userId TEXT REFERENCES users(userId),
     originalContentIds TEXT[] NOT NULL,
     remixedContentUrl TEXT NOT NULL,
     creationTimestamp TIMESTAMP DEFAULT NOW(),
     earnings DECIMAL DEFAULT 0
   );
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```

## Architecture

### Data Model
- **User**: Farcaster ID linked to wallet address
- **OriginalContent**: Licensed content available for remixing
- **Remix**: User-created remixes with IPFS storage and earnings tracking

### Key Components
- `ContentLibrary`: Browse and select source content
- `RemixEditor`: AI-powered editing interface
- `RoyaltyDashboard`: Earnings and analytics tracking

### API Integrations
- **Story Protocol**: IP management and royalty distribution
- **OpenAI**: AI-powered editing suggestions
- **Pinata**: Decentralized content storage
- **Turnkey**: Smart wallet infrastructure
- **Supabase**: Application data management

## Business Model

- **Pay-per-remix**: $0.50 - $2.00 per remix
- **Subscriptions**: $15/mo (50 remixes), $25/mo (100 remixes)
- **Automated royalty splits**: Fair compensation for original creators

## Design System

The app uses a custom design system with:
- **Colors**: Dark gradient background with accent colors
- **Typography**: Clean, readable font hierarchy
- **Components**: Reusable UI components with consistent styling
- **Motion**: Smooth animations with Framer Motion

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

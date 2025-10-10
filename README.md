# Caixinha de Dengo

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/preuxlqh2-7023s-projects/v0-v0certinho)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/vc2Byp9Ig7r)

Caixinha de Dengo is an e-commerce platform for themed subscription boxes designed for children. Each box contains educational toys, creative activities, and surprises tailored to different age groups and interests.

## Features

- Browse themed boxes (Dinosaurs, Space, Farm, Princesses, Superheroes, Ocean)
- Monthly subscription options
- Interactive quiz to find the perfect box
- Responsive design with mobile-first approach
- Dark mode support
- Database-driven product catalog with Neon PostgreSQL

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Neon PostgreSQL
- **UI Components**: shadcn/ui
- **Fonts**: Inter (body), Poppins (headings)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Neon database account (free tier available)

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/v0certinho.git
cd v0certinho
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:

Create a `.env.local` file in the root directory:

\`\`\`env
DATABASE_URL=your_neon_database_connection_string
\`\`\`

You can get your Neon database connection string from the [Neon Console](https://console.neon.tech).

4. Set up the database:

The database schema will be automatically created when you run the SQL scripts in the `scripts` folder. Make sure your Neon database is connected.

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Database Schema

### Products Table

\`\`\`sql
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  theme TEXT NOT NULL,
  age_range TEXT NOT NULL,
  is_subscription BOOLEAN DEFAULT FALSE,
  stock_quantity INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx              # Homepage
│   ├── produtos/             # Products listing page
│   ├── produto/[id]/         # Individual product page
│   ├── quiz/                 # Quiz page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── header.tsx            # Site header
│   ├── footer.tsx            # Site footer
│   ├── product-card.tsx      # Product card component
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── db.ts                 # Database utilities
│   ├── icons.ts              # Icon exports
│   └── utils.ts              # Utility functions
└── scripts/                  # Database scripts
\`\`\`

## Design System

### Colors

The design uses a vibrant, child-friendly color palette:

- **Primary (Orange)**: `oklch(0.72 0.18 55)` - Main brand color
- **Secondary (Purple)**: `oklch(0.55 0.15 295)` - Accent color
- **Accent (Teal)**: `oklch(0.62 0.12 195)` - Highlight color

### Typography

- **Headings**: Poppins (weights: 400, 600, 700, 800)
- **Body**: Inter
- All text uses proper line-height for readability
- Headings use `text-balance` for optimal line breaks
- Paragraphs use `text-pretty` for better text flow

## Deployment

This project is automatically deployed to Vercel. Any changes pushed to the main branch will trigger a new deployment.

### Manual Deployment

\`\`\`bash
npm run build
\`\`\`

The build output will be in the `.next` directory.

## Environment Variables

Required environment variables:

- `DATABASE_URL`: Your Neon PostgreSQL connection string

## Contributing

This project is built with [v0.app](https://v0.app). Continue building at:

**[https://v0.app/chat/projects/vc2Byp9Ig7r](https://v0.app/chat/projects/vc2Byp9Ig7r)**

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions, please open an issue on GitHub or contact support through the v0.app platform.

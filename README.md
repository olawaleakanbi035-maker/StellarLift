# StellarLift

StellarLift is an open-source humanitarian funding platform built on the Stellar blockchain. It uses streaming payments (drips) to support individuals and communities in need transparently.

## Features

- **Transparent Donations**: Every contribution is traceable on the Stellar blockchain
- **Streaming Payments**: Set up recurring "drip" donations for consistent support
- **Project Discovery**: Browse and support verified humanitarian projects
- **Dashboard**: Track your contributions and impact
- **Global Reach**: Send help anywhere in the world with minimal fees

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Blockchain**: Stellar SDK

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/stellarlift.git
cd stellarlift
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Stellar network configuration.

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
stellarlift/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── dashboard/         # Dashboard page
│   ├── projects/          # Projects listing
│   ├── projects/[id]/     # Project details
│   └── profile/          # User profile
├── components/           # Reusable UI components
├── lib/                  # Utilities and data
├── public/               # Static assets
└── styles/               # Global styles
```

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) for details.

# Contributing to MODA

First off, thanks for taking the time to contribute!

The following is a set of guidelines for contributing to MODA and its packages. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document in a pull request.

## Project Overview

MODA is a modern, minimalist e-commerce application built with:
- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router v6**

Please refer to [ARCHITECTURAL.md](./ARCHITECTURAL.md) for a detailed technical overview and [STYLES.md](./STYLES.md) for our design system guidelines.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

### Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/ecom-clothing.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000` (or the next available port).

## Development Workflow

1. **Create a Branch**: Always create a new branch for your work.
   ```bash
   git checkout -b feature/amazing-feature
   # or
   git checkout -b fix/annoying-bug
   ```

2. **Make Changes**: Implement your feature or fix.
   - components should go in `components/`
   - pages in `pages/`
   - reusable logic in `hooks/` or `utils/`
   - state management in `context/`

3. **Commit**: Use descriptive commit messages.
   ```bash
   git commit -m "feat: add secure checkout flow"
   ```

4. **Verify**: Ensure the build passes and no linting errors exist.
   ```bash
   npm run build
   ```

5. **Push & PR**: Push your branch and open a Pull Request.

## Code Style

- **TypeScript**: We use strict mode. Avoid `any` whenever possible. Define interfaces in `types/index.ts` or co-located with components if specific.
- **Tailwind**: Use utility classes for styling. Follow the color palette defined in `tailwind.config.js` (refer to `STYLES.md`).
- **Components**: Functional components only. Use structured props interfaces.
- **Naming**: PascalCase for components (`ProductCard.tsx`), camelCase for functions/vars (`calculateTotal`).

## Directory Structure

```
ecom-clothing/
├── components/     # Reusable UI components
├── context/        # React Context providers
├── data/           # Mock data and constants
├── pages/          # Page components (routes)
├── services/       # API service placeholders
├── types/          # TypeScript definitions
└── utils/          # Helper functions
```

## Attribution
This project is inspired by the Trivu design system.

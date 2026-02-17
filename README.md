# Todo Dashboard App

Dashboard aplikasi Todo dengan React yang terintegrasi dengan JSONPlaceholder API.

## Tech Stack

### Core
- **React** - UI Library
- **TypeScript** - Type Safety
- **Redux** - State Management
- **Redux-Thunk** - Async Middleware
- **React Router** - Routing
- **Vite** - Build Tool
- **Ant Design** - UI Components
- **Axios** - HTTP Client

### Testing
- **Vitest** - Unit Testing Framework
- **React Testing Library** - Component Testing
- **@testing-library/jest-dom** - DOM Matchers
- **Cypress** - E2E Testing Framework

### PWA & Performance
- **vite-plugin-pwa** - PWA Integration
- **Workbox** - Service Worker & Caching
- **React.memo** - Component Memoization
- **useCallback/useMemo** - Hook Optimization
- **React.lazy & Suspense** - Code Splitting

## Installation

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Testing

### Unit Testing

**Run tests:**

```bash
npm test                  # Interactive mode (watch)
npm test -- --run         # Run once
npm run test:ui           # Open Vitest UI
npm run test:coverage     # Run with coverage report
```

### E2E Testing

**Run E2E tests:**

```bash
npm run cypress:open      # Open Cypress UI (interactive)
npm run cypress:run       # Run in headless mode
npm run test:e2e          # Run E2E with dev server
npm run test:all          # Run unit + E2E tests
```

## Progressive Web App (PWA)

Aplikasi ini mendukung PWA dengan fitur:

```bash
npm run build
npm run preview
```

**Install PWA:**

1. Buka http://localhost:4173/ di browser
2. Klik tombol "Install" atau tunggu install prompt di address bar
3. PWA akan terinstall sebagai app

## Predefined Users (userId 1-10)

Berikut adalah daftar user yang sudah terdefinisi dalam sistem (userId 1-10):

| User ID | Email              | Password   | Name       |
| ------- | ------------------ | ---------- | ---------- |
| 1       | user1@example.com  | password1  | User One   |
| 2       | user2@example.com  | password2  | User Two   |
| 3       | user3@example.com  | password3  | User Three |
| 4       | user4@example.com  | password4  | User Four  |
| 5       | user5@example.com  | password5  | User Five  |
| 6       | user6@example.com  | password6  | User Six   |
| 7       | user7@example.com  | password7  | User Seven |
| 8       | user8@example.com  | password8  | User Eight |
| 9       | user9@example.com  | password9  | User Nine  |
| 10      | user10@example.com | password10 | User Ten   |

## API Integration

Menggunakan JSONPlaceholder API:

- **Base URL**: https://jsonplaceholder.typicode.com
- **Endpoint**: /todos

## Theme

- Light theme
- Dark theme

## Author

IN - Developed as Mini Project for React Advanced

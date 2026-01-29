# Project Management Frontend

A modern, lightweight Jira-like project management web application built with React, TypeScript, and Vite.

## Features

- ✅ **Authentication**: Login and registration with JWT token management
- ✅ **Dashboard**: Overview of assigned tickets, progress, and statistics
- ✅ **Dark Mode**: Full dark mode support with theme persistence
- ✅ **Responsive Design**: Mobile-first design with Tailwind CSS
- ✅ **Type Safety**: Full TypeScript support throughout the application
- ✅ **State Management**: Zustand for efficient global state
- ✅ **Data Fetching**: TanStack Query (React Query) for server state
- ✅ **Form Validation**: Zod schema validation with React Hook Form

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **React Router v6** - Routing
- **Zustand** - State management
- **TanStack Query** - Server state
- **TailwindCSS** - Styling
- **React Hook Form** + **Zod** - Forms & validation
- **Axios** - HTTP client
- **Lucide Icons** - Icons

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup

Create `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_WS_URL=http://localhost:8080
VITE_APP_NAME=Project Manager
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/    # UI components (Header, Sidebar, etc.)
├── pages/         # Page components (Login, Dashboard, etc.)
├── stores/        # Zustand stores (auth, UI, projects, tickets)
├── services/      # API services (auth, projects, tickets)
├── types/         # TypeScript definitions
├── utils/         # Utility functions
└── App.tsx        # Root component with routing
```

## Available Routes

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Dashboard (protected)
- `/projects` - Projects (coming soon)
- `/tickets` - Tickets (coming soon)

## Next Steps

- [ ] Projects CRUD operations
- [ ] Kanban board with drag & drop
- [ ] Ticket detail page
- [ ] Time logging
- [ ] Real-time updates via WebSocket
- [ ] Team management

## License

MIT

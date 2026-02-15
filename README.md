# Cloudflare Workers React Template

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/parcelscope-modern-geospatial-property-intelligence)]

A production-ready full-stack application template powered by **Cloudflare Workers**, **React 18**, **TypeScript**, **TailwindCSS**, and **shadcn/ui**. This template demonstrates a scalable chat application using **Durable Objects** for stateful entities (Users and ChatBoards) with indexed listing, CRUD operations, and real-time message handling.

## 🚀 Features

- **Serverless Backend**: Cloudflare Workers with Hono router for API routes
- **Reactive Frontend**: React 18 + Vite for fast development and hot reload
- **Type-Safe**: Full TypeScript support across frontend, worker, and shared types
- **State Management**: Durable Objects for entities (Users, Chats, Messages) with automatic indexing and pagination
- **UI Components**: shadcn/ui with TailwindCSS, dark mode, and animations
- **Data Fetching**: TanStack Query for optimistic updates and caching
- **Development Workflow**: Local preview, type generation (`wrangler types`), and one-click deployment
- **Scalable Storage**: Global Durable Object acting as a KV-like store with CAS for concurrency
- **API Ready**: RESTful endpoints for users, chats, and messages with CORS and error handling

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Backend** | Cloudflare Workers, Hono, Durable Objects |
| **Frontend** | React 18, Vite, TypeScript, TailwindCSS, shadcn/ui |
| **Data** | TanStack Query, Zod (validation-ready) |
| **UI/UX** | Lucide Icons, Framer Motion, Sonner (toasts) |
| **Dev Tools** | Bun, ESLint, Wrangler, Cloudflare Vite Plugin |

## ⚡ Quick Start

### Prerequisites

- [Bun](https://bun.sh/) 1.0+ (package manager and runtime)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/) (for deployment)
- Cloudflare account (free tier sufficient)

### Installation

1. Clone or download the project
2. Install dependencies:

```bash
bun install
```

3. Generate Worker types:

```bash
bun run cf-typegen
```

### Local Development

Start the development server (frontend + worker preview):

```bash
bun dev
```

- Frontend: http://localhost:3000
- Worker API: http://localhost:8787/api (via Wrangler dev integration)

Make API calls to test entities:

```bash
# List users
curl http://localhost:8787/api/users

# Create chat
curl -X POST http://localhost:8787/api/chats \
  -H "Content-Type: application/json" \
  -d '{"title": "My Chat"}'
```

### Build & Preview

```bash
bun run build    # Build frontend assets
bun run preview  # Preview production build
```

## 📖 Usage

### Frontend Integration

Use the `api` helper from `src/lib/api-client.ts`:

```tsx
import { api } from '@/lib/api-client';

const users = await api<User[]>('/api/users');
const chat = await api<Chat>('/api/chats', {
  method: 'POST',
  body: JSON.stringify({ title: 'New Chat' })
});
```

### Backend Routes (Worker)

All routes under `/api/`:

- `GET /api/users` - List users (paginated)
- `POST /api/users` - Create user
- `GET /api/chats` - List chats
- `POST /api/chats` - Create chat
- `GET /api/chats/:chatId/messages` - List messages
- `POST /api/chats/:chatId/messages` - Send message
- `DELETE /api/users/:id` - Delete user
- Bulk delete endpoints available

**Custom Routes**: Add to `worker/user-routes.ts` and restart dev server.

**Entities**: Extend `IndexedEntity` in `worker/entities.ts` for new models (auto-indexed).

### Theme & Layout

- Dark/Light mode toggle (automatic + manual)
- Optional sidebar layout (`AppLayout`)
- Responsive design with Tailwind

## ☁️ Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

This builds frontend assets, bundles the Worker, and deploys via Wrangler.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/parcelscope-modern-geospatial-property-intelligence)

**Custom Domain**: Update `wrangler.jsonc` and run `wrangler deploy`.

**Environment Variables**: Set secrets with `wrangler secret put <NAME>`.

## 🏗 Project Structure

```
├── shared/          # Shared types & mock data
├── src/             # React frontend
│   ├── components/  # shadcn/ui + custom
│   ├── pages/       # Routes (React Router)
│   └── lib/         # API client, utils
├── worker/          # Cloudflare Worker backend
│   ├── core-utils.ts # Entity base classes (DO NOT MODIFY)
│   ├── entities.ts   # UserEntity, ChatBoardEntity
│   └── user-routes.ts # Your API routes
└── wrangler.jsonc   # Worker config
```

## 🤝 Contributing

1. Fork & clone
2. Install deps: `bun install`
3. Create feature branch: `bun dev`
4. Add routes in `worker/user-routes.ts` or UI in `src/pages/`
5. Test locally
6. PR with clear description

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

⭐ **Star on GitHub** · 💬 **Join the Cloudflare Workers Discord** · 🐛 **Report bugs**
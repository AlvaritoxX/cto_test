# Next.js Project - Online Status Component

This is a [Next.js](https://nextjs.org) project featuring a professional navbar with an integrated online/offline status dropdown component.

## Features

- 🟢 **Online/Offline Status Toggle** - Visual indicator with animated pulse
- 📋 **Offline Reason Selector** - Professional dropdown with multiple options
- 📬 **Inbox Message Counter** - Badge showing unread messages
- 💾 **LocalStorage Sync** - Persists status across sessions
- 🔄 **API Integration** - Syncs with backend endpoints
- 📱 **Responsive Design** - Works on desktop and mobile
- 🌙 **Dark Mode Support** - Automatic theme adaptation
- ⚡ **Loading States** - Visual feedback during updates

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
app/
├── components/
│   ├── Navbar.tsx              # Main navigation bar
│   └── OnlineStatus.tsx        # Online/Offline dropdown component
├── hooks/
│   └── useOnlineStatus.ts      # Custom hook for status management
├── api/
│   ├── set_user_online/
│   │   └── route.ts           # API endpoint for status updates
│   └── assign_botted_conversations/
│       └── route.ts           # API endpoint for bot assignments
├── layout.tsx                  # Root layout with navbar
└── page.tsx                    # Home page
```

## Component Usage

The OnlineStatus component is integrated into the Navbar and provides:

1. **Status Indicator** (always visible):
   - Green animated dot when online
   - Red dot when offline
   - Current status text

2. **Dropdown Menu** (when opened):
   - Toggle switch to change online/offline
   - Offline reason selector (lunch, meeting, busy, end of day)
   - Unread messages counter
   - Loading spinner during updates

## API Endpoints

### POST `/api/set_user_online`
Updates user online status:
```json
{
  "online": true,
  "offline_reason": "lunch"
}
```

### POST `/api/assign_botted_conversations`
Assigns conversations to bot when user goes offline.

## Technical Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **localStorage** - Client-side persistence

## Documentation

For detailed implementation details, see [ONLINE_STATUS_IMPLEMENTATION.md](./ONLINE_STATUS_IMPLEMENTATION.md)

## Development

This project uses:
- ESLint for code linting
- TypeScript for type checking
- Tailwind CSS for styling

Run type checking:
```bash
npm run build
```

Run linting:
```bash
npm run lint
```

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

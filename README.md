# Ajo - Digital Rotating Savings App

A modern mobile app for managing traditional Nigerian Ajo/Esusu rotating savings groups.

## What is Ajo?

Ajo (also known as Esusu) is a traditional rotating savings system where a group of people contribute a fixed amount regularly, and one member collects the entire pool in rotation. This app digitizes and modernizes this trusted system.

## Features

### Home Dashboard
- View total savings and amount received
- Quick stats: active groups, upcoming payouts
- Recent activity feed
- Horizontal scroll of group cards

### Groups Management
- View all savings groups with search and filter
- Create new groups with customizable settings
- Track contribution cycles and payout schedules
- See pool amounts and member counts

### Group Details
- Overview tab: Payout rotation schedule
- Members tab: View all members, invite new ones
- Contributions tab: Track paid/pending contributions

### Activity History
- Full transaction log
- Filter by type (contributions, payouts, joins)
- Grouped by date

### Profile
- Account settings
- Notification preferences
- Payment methods (placeholder)
- Security settings (placeholder)

## Tech Stack

- Expo SDK 53 + React Native 0.76.7
- TypeScript
- NativeWind (TailwindCSS)
- Zustand for state management
- React Native Reanimated for animations
- Expo Router for navigation

## App Structure

```
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx     # Tab navigation
│   │   ├── index.tsx       # Home screen
│   │   ├── groups.tsx      # Groups list
│   │   ├── activity.tsx    # Activity history
│   │   └── profile.tsx     # User profile
│   ├── group/
│   │   └── [id].tsx        # Group detail screen
│   ├── create-group.tsx    # Create group modal
│   └── _layout.tsx         # Root layout
├── lib/
│   ├── store.ts            # Zustand store + types
│   └── cn.ts               # className utility
└── components/
```

## Color Scheme

- Primary: #10B981 (Emerald green)
- Background: #0A0F1C (Dark navy)
- Card: #1A1F2E (Lighter navy)
- Accent colors: Amber (#F59E0B), Purple (#8B5CF6), Blue (#3B82F6)

# Ajo - Digital Rotating Savings App

A modern mobile app for managing traditional Nigerian Ajo/Esusu rotating savings groups.

## What is Ajo?

Ajo (also known as Esusu) is a traditional rotating savings system where a group of people contribute a fixed amount regularly, and one member collects the entire pool in rotation. This app digitizes and modernizes this trusted system.

## New User Journey (End-to-End)

### 1. Download & Open App
When a new user downloads and opens the app for the first time:

### 2. Onboarding (3 slides)
- **Slide 1: "Save Together"** - Learn about group savings
- **Slide 2: "Grow Your Money"** - Understand how contributions and payouts work
- **Slide 3: "Track Everything"** - See the tracking features
- User can skip or tap "Next" through slides

### 3. Profile Setup
- Enter your name
- Enter your phone number (+234)
- Tap "Continue" to create account

### 4. Home Dashboard (Empty State)
- Welcome message with your name
- Total savings: ₦0
- No groups yet - prompt to create first group

### 5. Create First Ajo Group
- Tap "+" button on Groups tab
- **Step 1:** Name your group, add description, pick color
- **Step 2:** Set contribution amount (e.g., ₦50,000) and frequency (weekly/monthly)
- **Step 3:** Add members (yourself + at least 1 other person)
- Preview pool amount and create group

### 6. Manage Your Group
- View group details (pool amount, cycle, next payout)
- **Overview tab:** See payout rotation schedule
- **Members tab:** View members, invite new ones
- **Contributions tab:** Track who has paid

### 7. Track Payments
- When a member pays, tap their name in Contributions tab
- Confirm payment to mark as "Paid"
- Activity feed updates automatically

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
- Contributions tab: Track paid/pending contributions (tap to mark as paid)

### Activity History
- Full transaction log
- Filter by type (contributions, payouts, joins)
- Grouped by date

### Profile
- Account settings
- Notification preferences
- View savings stats

## Tech Stack

- Expo SDK 53 + React Native 0.76.7
- TypeScript
- NativeWind (TailwindCSS)
- Zustand for state management (persisted to AsyncStorage)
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
│   ├── onboarding.tsx      # Onboarding slides (new users)
│   ├── setup-profile.tsx   # Profile setup (new users)
│   ├── create-group.tsx    # Create group modal
│   └── _layout.tsx         # Root layout with auth check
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

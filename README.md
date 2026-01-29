# POSBook - POS Agent Banking Management App

A mobile app for Nigerian POS agents to track transactions, manage float, and reconcile daily earnings.

## What is POSBook?

Nigeria has over 1 million POS agents providing essential banking services in communities across the country. POSBook helps these agents:
- Track every transaction (withdrawals, deposits, transfers, bills)
- Manage float balance and get low balance alerts
- Reconcile daily earnings and spot discrepancies
- Keep accurate records for business growth

## New User Journey

### 1. Download & Open App
When a new POS agent downloads and opens the app:

### 2. Onboarding (3 slides)
- **Slide 1: "Track Every Transaction"** - Log all POS transactions
- **Slide 2: "Manage Your Float"** - Monitor balance in real-time
- **Slide 3: "Daily Reconciliation"** - Close each day with confidence

### 3. Profile Setup
- Enter your name
- Enter business name (optional)
- Enter phone number (+234)
- Enter location (e.g., Ikeja, Lagos)
- Set initial float balance (optional)

### 4. Dashboard
- View float balance with reload button
- Cash on hand and today's earnings
- Daily target progress bar
- Quick action buttons (Withdrawal, Deposit, Transfer, Bills)
- Today's transaction summary
- Recent transactions list

## Features

### Dashboard
- Float balance card with low balance warning
- Cash on hand tracking
- Today's earnings display
- Daily target progress (customizable)
- Quick action buttons for common transactions
- Today's summary (withdrawals, deposits, others count)
- Recent transactions with tap to view details

### Transactions
- Full transaction history
- Search by reference or customer
- Filter by type (all, withdrawal, deposit, transfer, bills, airtime)
- Grouped by date (Today, Yesterday, etc.)
- Tap any transaction for full details

### Float Management
- Current float balance with status indicator
- Low/Critical float warnings
- Cash on hand tracking
- Total balance overview
- Float reload history
- Quick actions (Reload Float, Reconcile Day)

### Reload Float
- Select reload source (Bank Deposit, Transfer, Cash, Agent)
- Enter amount (minimum ₦1,000)
- Preview new balance
- Add source name and notes (optional)

### New Transaction
- Select transaction type with visual icons
- Enter amount with real-time fee calculation
- Balance validation (prevent insufficient float)
- Add customer details (optional)
- Success confirmation with balance impact

### Daily Reconciliation
- Today's reconciliation status card
- Start Day / Close Day workflow
- Today's breakdown (withdrawals, deposits, success rate)
- Close day with actual closing balance
- Discrepancy detection
- Past reconciliation history

### Transaction Details
- Full transaction information
- Copy reference and phone number
- Balance impact explanation
- Status display (Successful, Failed, Pending)

## Tech Stack

- Expo SDK 53 + React Native 0.76.7
- TypeScript
- NativeWind (TailwindCSS)
- Zustand for state management (persisted to AsyncStorage)
- React Native Reanimated for animations
- Expo Router for navigation
- Expo Haptics for feedback

## App Structure

```
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Tab navigation
│   │   ├── index.tsx          # Dashboard
│   │   ├── transactions.tsx   # Transaction history
│   │   ├── float.tsx          # Float management
│   │   └── reconcile.tsx      # Daily reconciliation
│   ├── transaction/
│   │   └── [id].tsx           # Transaction detail
│   ├── onboarding.tsx         # Onboarding slides
│   ├── setup-profile.tsx      # Profile setup
│   ├── new-transaction.tsx    # New transaction modal
│   ├── reload-float.tsx       # Reload float modal
│   └── _layout.tsx            # Root layout with auth check
├── lib/
│   ├── pos-store.ts           # Zustand store + types
│   └── cn.ts                  # className utility
└── components/
```

## Color Scheme

- Primary: #3B82F6 (Blue)
- Success: #10B981 (Green)
- Warning: #F59E0B (Amber)
- Error: #EF4444 (Red)
- Background: #0A0F1C (Dark navy)
- Card: #1A1F2E (Lighter navy)
- Accent: #8B5CF6 (Purple)

## Transaction Types & Colors

- Withdrawal: #10B981 (Green) - Customer gets cash
- Deposit: #3B82F6 (Blue) - Agent receives cash
- Transfer: #8B5CF6 (Purple) - Electronic transfer
- Bills: #F59E0B (Amber) - Bill payments
- Airtime: #EC4899 (Pink) - Mobile top-up

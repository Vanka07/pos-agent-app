# POSBook - POS Agent Banking Management App

A fully-functional mobile app for Nigerian POS agents to track transactions, manage float, and reconcile daily earnings.

## What is POSBook?

Nigeria has over 1 million POS agents providing essential banking services in communities across the country. POSBook helps these agents:
- Track every transaction (withdrawals, deposits, transfers, bills, airtime)
- Manage float balance and get low balance alerts
- Reconcile daily earnings and spot discrepancies
- Keep accurate records for business growth

## App Status: Ready for Deployment

This app is fully functional with all core features working. You can deploy it as-is for testing or production use.

## User Journey

### 1. Onboarding (3 slides)
- **Track Every Transaction** - Log all POS transactions instantly
- **Manage Your Float** - Monitor balance in real-time with alerts
- **Daily Reconciliation** - Close each day with confidence

### 2. Profile Setup
- Enter name and business name
- Phone number (+234 Nigeria)
- Location
- Initial float balance (optional)

### 3. Main Dashboard
- Float balance with reload button
- Cash on hand and today's earnings
- Daily target progress bar
- Quick action buttons (Withdrawal, Deposit, Transfer, Bills)
- Today's transaction summary
- Recent transactions list
- Settings access

## Features

### Dashboard Tab
- Dynamic greeting based on time of day
- Float balance card with low balance warning (< ₦50,000)
- Cash on hand tracking
- Today's earnings display
- Daily target progress (customizable in Settings)
- Quick action buttons for common transactions
- Today's summary (withdrawals, deposits, others count)
- Recent transactions with tap to view details
- Settings button for profile management

### Transactions Tab
- Full transaction history
- Search by reference or customer name
- Filter by type (All, Withdrawals, Deposits, Transfers, Bills)
- Grouped by date (Today, Yesterday, older dates)
- Tap any transaction for full details
- FAB button for quick new transaction

### Float Tab
- Current float balance with status indicator
- Low float warning (amber < ₦50,000)
- Critical float warning (red < ₦20,000)
- Cash on hand tracking
- Total balance overview
- Today's reload stats
- Float reload history
- Quick actions (Reload Float, Reconcile Day)

### Reconcile Tab
- Today's reconciliation status (Not Started / In Progress / Closed)
- Start Day button (initializes with opening balance)
- Close Day workflow with actual balance entry
- Today's breakdown (withdrawals, deposits, success/failed counts)
- Discrepancy detection and tracking
- Past 7 days reconciliation history

### Settings Screen
- Edit profile (name, business name, phone, location)
- Customize daily target
- View terminal ID and bank partner
- Help & Support access
- About POSBook
- Reset app data (danger zone)

### Help & Support
- Quick tips for daily operations
- FAQ with common questions answered
- Contact options (WhatsApp, Email, Phone)

### About
- App version and mission statement
- Key features overview

## Transaction Modals

### New Transaction
- Select type with visual icons (Withdrawal, Deposit, Transfer, Bills, Airtime)
- Amount input with real-time fee calculation
- Balance validation (prevents insufficient float)
- Customer name and phone (optional)
- Notes field
- Success confirmation with haptic feedback

### Reload Float
- Current balance display
- Source selection (Bank Deposit, Transfer, Cash, Agent)
- Amount input (minimum ₦1,000)
- New balance preview
- Source name and notes (optional)
- Success confirmation

### Transaction Details
- Large amount display with status badge
- Full transaction information
- Copy reference number to clipboard
- Copy customer phone to clipboard
- Balance impact explanation

## Fee Structure (Auto-calculated)

| Transaction Type | Fee |
|-----------------|-----|
| Withdrawal | 1% (max ₦200) |
| Deposit | 0.5% (max ₦100) |
| Transfer | 1% (max ₦150) |
| Bills | ₦100 flat |
| Airtime | ₦50 flat |

## Tech Stack

- Expo SDK 53 + React Native 0.76.7
- TypeScript with strict mode
- NativeWind (TailwindCSS for React Native)
- Zustand for state management (persisted to AsyncStorage)
- React Query for async state patterns
- React Native Reanimated v3 for animations
- React Native Gesture Handler for gestures
- Expo Router for file-based navigation
- Expo Haptics for tactile feedback
- Lucide React Native for icons

## App Structure

```
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Tab navigation (4 tabs)
│   │   ├── index.tsx          # Dashboard
│   │   ├── transactions.tsx   # Transaction history
│   │   ├── float.tsx          # Float management
│   │   └── reconcile.tsx      # Daily reconciliation
│   ├── transaction/
│   │   └── [id].tsx           # Transaction detail (dynamic route)
│   ├── onboarding.tsx         # Onboarding slides
│   ├── setup-profile.tsx      # Profile setup
│   ├── new-transaction.tsx    # New transaction modal
│   ├── reload-float.tsx       # Reload float modal
│   ├── settings.tsx           # Settings & profile
│   ├── help.tsx               # Help & FAQ
│   ├── about.tsx              # About POSBook
│   └── _layout.tsx            # Root layout with auth routing
├── lib/
│   ├── pos-store.ts           # Zustand store, types, helpers
│   └── cn.ts                  # className merge utility
└── components/
    └── Themed.tsx             # Theme wrapper
```

## Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | #3B82F6 | Active states, deposits, links |
| Success | #10B981 | Withdrawals, positive values, confirmations |
| Warning | #F59E0B | Low balance alerts, pending states, bills |
| Error | #EF4444 | Failed transactions, critical alerts, destructive actions |
| Background | #0A0F1C | Main app background |
| Card | #1A1F2E | Card backgrounds, elevated surfaces |
| Accent | #8B5CF6 | Transfers, secondary actions |
| Pink | #EC4899 | Airtime transactions |

## Data Persistence

All app data is persisted locally using AsyncStorage:
- Agent profile and settings
- All transactions
- Float reload history
- Daily reconciliation records
- Onboarding completion status

Data persists across app restarts and remains on the user's device.

## Demo Data

The app includes realistic demo data for immediate testing:
- Demo agent: Chidi Okonkwo (Ikeja, Lagos)
- 6 sample transactions from today
- 2 float reload records
- ₦185,000 float balance
- ₦72,000 cash on hand

## Deployment

The app is ready for deployment. To publish:
1. Use the Vibecode "Share" button and select "Submit to App Store"
2. Add app icon and splash screen via the IMAGES tab
3. Configure app name in the Vibecode settings

## Future Enhancements (Optional)

- Backend API integration for cloud sync
- Multi-device support
- Location-based cash point finder
- Export reports (CSV/PDF)
- Push notifications for low float
- Biometric app lock

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
export type TransactionType = 'withdrawal' | 'deposit' | 'transfer' | 'bills' | 'airtime';
export type TransactionStatus = 'successful' | 'failed' | 'pending';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  fee: number;
  customerName?: string;
  customerPhone?: string;
  reference: string;
  status: TransactionStatus;
  timestamp: string;
  note?: string;
}

export interface FloatReload {
  id: string;
  amount: number;
  source: 'bank' | 'transfer' | 'cash' | 'agent';
  sourceName?: string;
  timestamp: string;
  note?: string;
}

export interface DailyReconciliation {
  id: string;
  date: string;
  openingBalance: number;
  closingBalance: number;
  totalTransactions: number;
  totalFees: number;
  totalWithdrawals: number;
  totalDeposits: number;
  discrepancy: number;
  notes?: string;
  isClosed: boolean;
}

export interface CashPoint {
  id: string;
  name: string;
  type: 'bank' | 'atm' | 'agent' | 'branch';
  address: string;
  distance?: string;
  latitude: number;
  longitude: number;
  phone?: string;
  openHours?: string;
}

export interface Agent {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  location: string;
  terminalId?: string;
  bankPartner?: string;
  floatBalance: number;
  cashOnHand: number;
  dailyTarget: number;
}

interface POSStore {
  // Onboarding
  hasCompletedOnboarding: boolean;

  // Agent Profile
  agent: Agent | null;

  // Transactions
  transactions: Transaction[];

  // Float Management
  floatReloads: FloatReload[];

  // Reconciliation
  reconciliations: DailyReconciliation[];

  // Actions
  completeOnboarding: (agent: Agent) => void;
  updateAgent: (updates: Partial<Agent>) => void;

  // Transaction Actions
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;

  // Float Actions
  addFloatReload: (reload: FloatReload) => void;
  updateFloatBalance: (amount: number) => void;
  updateCashOnHand: (amount: number) => void;

  // Reconciliation Actions
  startDay: (openingBalance: number) => void;
  closeDay: (closingBalance: number, notes?: string) => void;

  // Utility
  getTodayTransactions: () => Transaction[];
  getTodayEarnings: () => number;
  resetStore: () => void;
}

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 15);

// Generate reference number
export const generateReference = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `POS${timestamp}${random}`;
};

// Get today's date string
const getTodayString = () => new Date().toISOString().split('T')[0];

// Generate demo transactions for today
const generateDemoTransactions = (): Transaction[] => {
  const today = new Date();
  const transactions: Transaction[] = [
    {
      id: 'demo1',
      type: 'withdrawal',
      amount: 20000,
      fee: 200,
      customerName: 'Adebayo Johnson',
      customerPhone: '08031234567',
      reference: 'POS12345ABC',
      status: 'successful',
      timestamp: new Date(today.getTime() - 30 * 60000).toISOString(), // 30 mins ago
    },
    {
      id: 'demo2',
      type: 'deposit',
      amount: 50000,
      fee: 100,
      customerName: 'Chioma Okafor',
      customerPhone: '08098765432',
      reference: 'POS12346DEF',
      status: 'successful',
      timestamp: new Date(today.getTime() - 60 * 60000).toISOString(), // 1 hour ago
    },
    {
      id: 'demo3',
      type: 'transfer',
      amount: 15000,
      fee: 150,
      customerName: 'Emeka Nwankwo',
      customerPhone: '07012345678',
      reference: 'POS12347GHI',
      status: 'successful',
      timestamp: new Date(today.getTime() - 90 * 60000).toISOString(), // 1.5 hours ago
    },
    {
      id: 'demo4',
      type: 'bills',
      amount: 5000,
      fee: 100,
      customerName: 'Fatima Bello',
      reference: 'POS12348JKL',
      status: 'successful',
      timestamp: new Date(today.getTime() - 120 * 60000).toISOString(), // 2 hours ago
      note: 'DSTV Subscription',
    },
    {
      id: 'demo5',
      type: 'airtime',
      amount: 2000,
      fee: 50,
      customerPhone: '09087654321',
      reference: 'POS12349MNO',
      status: 'successful',
      timestamp: new Date(today.getTime() - 150 * 60000).toISOString(), // 2.5 hours ago
    },
    {
      id: 'demo6',
      type: 'withdrawal',
      amount: 10000,
      fee: 100,
      customerName: 'Grace Adekunle',
      reference: 'POS12350PQR',
      status: 'successful',
      timestamp: new Date(today.getTime() - 180 * 60000).toISOString(), // 3 hours ago
    },
  ];
  return transactions;
};

// Demo agent profile
const demoAgent: Agent = {
  id: 'demo-agent',
  name: 'Chidi Okonkwo',
  businessName: "Chidi's POS Services",
  phone: '08031234567',
  location: 'Ikeja, Lagos',
  terminalId: 'TID-2024-001',
  bankPartner: 'First Bank',
  floatBalance: 185000,
  cashOnHand: 72000,
  dailyTarget: 50000,
};

// Demo float reloads
const demoFloatReloads: FloatReload[] = [
  {
    id: 'reload1',
    amount: 100000,
    source: 'bank',
    sourceName: 'First Bank Ikeja',
    timestamp: new Date(Date.now() - 24 * 60 * 60000).toISOString(), // Yesterday
  },
  {
    id: 'reload2',
    amount: 50000,
    source: 'transfer',
    sourceName: 'GTBank Transfer',
    timestamp: new Date(Date.now() - 48 * 60 * 60000).toISOString(), // 2 days ago
  },
];

// Initial state with demo data
const initialState = {
  hasCompletedOnboarding: true,
  agent: demoAgent,
  transactions: generateDemoTransactions(),
  floatReloads: demoFloatReloads,
  reconciliations: [] as DailyReconciliation[],
};

export const usePOSStore = create<POSStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeOnboarding: (agent) =>
        set({
          hasCompletedOnboarding: true,
          agent,
        }),

      updateAgent: (updates) =>
        set((state) => ({
          agent: state.agent ? { ...state.agent, ...updates } : null,
        })),

      addTransaction: (transaction) =>
        set((state) => {
          const newFloatBalance = state.agent?.floatBalance ?? 0;
          const newCashOnHand = state.agent?.cashOnHand ?? 0;

          // Update balances based on transaction type
          let floatChange = 0;
          let cashChange = 0;

          if (transaction.status === 'successful') {
            switch (transaction.type) {
              case 'withdrawal':
                // Customer gets cash, agent gets float
                floatChange = transaction.amount;
                cashChange = -transaction.amount;
                break;
              case 'deposit':
                // Agent gives float, gets cash
                floatChange = -transaction.amount;
                cashChange = transaction.amount;
                break;
              case 'transfer':
              case 'bills':
              case 'airtime':
                // Float decreases, cash increases (fee)
                floatChange = -transaction.amount;
                cashChange = transaction.fee;
                break;
            }
          }

          return {
            transactions: [transaction, ...state.transactions],
            agent: state.agent
              ? {
                  ...state.agent,
                  floatBalance: newFloatBalance + floatChange,
                  cashOnHand: newCashOnHand + cashChange,
                }
              : null,
          };
        }),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      addFloatReload: (reload) =>
        set((state) => ({
          floatReloads: [reload, ...state.floatReloads],
          agent: state.agent
            ? {
                ...state.agent,
                floatBalance: state.agent.floatBalance + reload.amount,
              }
            : null,
        })),

      updateFloatBalance: (amount) =>
        set((state) => ({
          agent: state.agent
            ? { ...state.agent, floatBalance: amount }
            : null,
        })),

      updateCashOnHand: (amount) =>
        set((state) => ({
          agent: state.agent
            ? { ...state.agent, cashOnHand: amount }
            : null,
        })),

      startDay: (openingBalance) =>
        set((state) => {
          const today = getTodayString();
          const existingReconciliation = state.reconciliations.find(
            (r) => r.date === today
          );

          if (existingReconciliation) {
            return state; // Already started
          }

          const newReconciliation: DailyReconciliation = {
            id: generateId(),
            date: today,
            openingBalance,
            closingBalance: 0,
            totalTransactions: 0,
            totalFees: 0,
            totalWithdrawals: 0,
            totalDeposits: 0,
            discrepancy: 0,
            isClosed: false,
          };

          return {
            reconciliations: [newReconciliation, ...state.reconciliations],
          };
        }),

      closeDay: (closingBalance, notes) =>
        set((state) => {
          const today = getTodayString();
          const todayTransactions = state.transactions.filter(
            (t) => t.timestamp.startsWith(today) && t.status === 'successful'
          );

          const totalFees = todayTransactions.reduce((sum, t) => sum + t.fee, 0);
          const totalWithdrawals = todayTransactions
            .filter((t) => t.type === 'withdrawal')
            .reduce((sum, t) => sum + t.amount, 0);
          const totalDeposits = todayTransactions
            .filter((t) => t.type === 'deposit')
            .reduce((sum, t) => sum + t.amount, 0);

          return {
            reconciliations: state.reconciliations.map((r) =>
              r.date === today
                ? {
                    ...r,
                    closingBalance,
                    totalTransactions: todayTransactions.length,
                    totalFees,
                    totalWithdrawals,
                    totalDeposits,
                    discrepancy: closingBalance - r.openingBalance - totalFees,
                    notes,
                    isClosed: true,
                  }
                : r
            ),
          };
        }),

      getTodayTransactions: () => {
        const today = getTodayString();
        return get().transactions.filter((t) => t.timestamp.startsWith(today));
      },

      getTodayEarnings: () => {
        const today = getTodayString();
        return get()
          .transactions.filter(
            (t) => t.timestamp.startsWith(today) && t.status === 'successful'
          )
          .reduce((sum, t) => sum + t.fee, 0);
      },

      resetStore: () => set(initialState),
    }),
    {
      name: 'pos-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Helper function to format currency
export const formatNaira = (amount: number): string => {
  return `₦${amount.toLocaleString()}`;
};

// Helper to get transaction type label
export const getTransactionTypeLabel = (type: TransactionType): string => {
  const labels: Record<TransactionType, string> = {
    withdrawal: 'Withdrawal',
    deposit: 'Deposit',
    transfer: 'Transfer',
    bills: 'Bill Payment',
    airtime: 'Airtime',
  };
  return labels[type];
};

// Helper to get transaction type color
export const getTransactionTypeColor = (type: TransactionType): string => {
  const colors: Record<TransactionType, string> = {
    withdrawal: '#10B981',
    deposit: '#3B82F6',
    transfer: '#8B5CF6',
    bills: '#F59E0B',
    airtime: '#EC4899',
  };
  return colors[type];
};

// Helper to get time from timestamp
export const getTimeFromTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Helper to format date
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (dateString === today.toISOString().split('T')[0]) {
    return 'Today';
  } else if (dateString === yesterday.toISOString().split('T')[0]) {
    return 'Yesterday';
  }

  return date.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
};

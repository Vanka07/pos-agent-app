import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
export interface Member {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  isAdmin?: boolean;
}

export interface Contribution {
  id: string;
  memberId: string;
  amount: number;
  date: string;
  cycleNumber: number;
  status: 'pending' | 'paid' | 'late';
}

export interface Payout {
  id: string;
  memberId: string;
  amount: number;
  date: string;
  cycleNumber: number;
  status: 'pending' | 'completed';
}

export interface AjoGroup {
  id: string;
  name: string;
  description?: string;
  contributionAmount: number;
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
  members: Member[];
  contributions: Contribution[];
  payouts: Payout[];
  currentCycle: number;
  totalCycles: number;
  startDate: string;
  nextPayoutDate: string;
  nextPayoutMemberId: string;
  createdAt: string;
  color: string;
}

export interface Activity {
  id: string;
  type: 'contribution' | 'payout' | 'join' | 'create';
  groupId: string;
  groupName: string;
  memberId?: string;
  memberName?: string;
  amount?: number;
  date: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  totalSaved: number;
  totalReceived: number;
}

interface AjoStore {
  // Onboarding state
  hasCompletedOnboarding: boolean;

  user: User | null;
  groups: AjoGroup[];
  activities: Activity[];

  // Actions
  completeOnboarding: (user: User) => void;
  setUser: (user: User) => void;
  addGroup: (group: AjoGroup) => void;
  updateGroup: (groupId: string, updates: Partial<AjoGroup>) => void;
  deleteGroup: (groupId: string) => void;
  addMember: (groupId: string, member: Member) => void;
  removeMember: (groupId: string, memberId: string) => void;
  addContribution: (groupId: string, contribution: Contribution) => void;
  updateContribution: (groupId: string, contributionId: string, updates: Partial<Contribution>) => void;
  addPayout: (groupId: string, payout: Payout) => void;
  addActivity: (activity: Activity) => void;
  resetStore: () => void;
}

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 15);

// Initial empty state for new users
const initialState = {
  hasCompletedOnboarding: false,
  user: null,
  groups: [],
  activities: [],
};

export const useAjoStore = create<AjoStore>()(
  persist(
    (set) => ({
      ...initialState,

      completeOnboarding: (user) =>
        set({
          hasCompletedOnboarding: true,
          user,
        }),

      setUser: (user) => set({ user }),

      addGroup: (group) =>
        set((state) => ({
          groups: [...state.groups, group],
          activities: [
            {
              id: generateId(),
              type: 'create',
              groupId: group.id,
              groupName: group.name,
              date: new Date().toISOString().split('T')[0],
              description: `You created ${group.name}`,
            },
            ...state.activities,
          ],
        })),

      updateGroup: (groupId, updates) =>
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId ? { ...g, ...updates } : g
          ),
        })),

      deleteGroup: (groupId) =>
        set((state) => ({
          groups: state.groups.filter((g) => g.id !== groupId),
        })),

      addMember: (groupId, member) =>
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: [...g.members, member] }
              : g
          ),
          activities: [
            {
              id: generateId(),
              type: 'join',
              groupId,
              groupName: state.groups.find((g) => g.id === groupId)?.name || '',
              memberId: member.id,
              memberName: member.name,
              date: new Date().toISOString().split('T')[0],
              description: `${member.name} joined the group`,
            },
            ...state.activities,
          ],
        })),

      removeMember: (groupId, memberId) =>
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: g.members.filter((m) => m.id !== memberId) }
              : g
          ),
        })),

      addContribution: (groupId, contribution) =>
        set((state) => {
          const group = state.groups.find((g) => g.id === groupId);
          const member = group?.members.find((m) => m.id === contribution.memberId);
          return {
            groups: state.groups.map((g) =>
              g.id === groupId
                ? { ...g, contributions: [...g.contributions, contribution] }
                : g
            ),
            activities: [
              {
                id: generateId(),
                type: 'contribution',
                groupId,
                groupName: group?.name || '',
                memberId: contribution.memberId,
                memberName: member?.name || '',
                amount: contribution.amount,
                date: contribution.date,
                description: `${member?.name} paid ₦${contribution.amount.toLocaleString()} contribution`,
              },
              ...state.activities,
            ],
            user: state.user
              ? {
                  ...state.user,
                  totalSaved: state.user.totalSaved + contribution.amount,
                }
              : null,
          };
        }),

      updateContribution: (groupId, contributionId, updates) =>
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? {
                  ...g,
                  contributions: g.contributions.map((c) =>
                    c.id === contributionId ? { ...c, ...updates } : c
                  ),
                }
              : g
          ),
        })),

      addPayout: (groupId, payout) =>
        set((state) => {
          const group = state.groups.find((g) => g.id === groupId);
          const member = group?.members.find((m) => m.id === payout.memberId);
          return {
            groups: state.groups.map((g) =>
              g.id === groupId
                ? { ...g, payouts: [...g.payouts, payout] }
                : g
            ),
            activities: [
              {
                id: generateId(),
                type: 'payout',
                groupId,
                groupName: group?.name || '',
                memberId: payout.memberId,
                memberName: member?.name || '',
                amount: payout.amount,
                date: payout.date,
                description: `${member?.name} received ₦${payout.amount.toLocaleString()} payout`,
              },
              ...state.activities,
            ],
            user: state.user
              ? {
                  ...state.user,
                  totalReceived: state.user.totalReceived + payout.amount,
                }
              : null,
          };
        }),

      addActivity: (activity) =>
        set((state) => ({
          activities: [activity, ...state.activities],
        })),

      resetStore: () => set(initialState),
    }),
    {
      name: 'ajo-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Helper function to format currency
export const formatNaira = (amount: number): string => {
  return `₦${amount.toLocaleString()}`;
};

// Helper function to get frequency label
export const getFrequencyLabel = (frequency: AjoGroup['frequency']): string => {
  const labels = {
    daily: 'Daily',
    weekly: 'Weekly',
    biweekly: 'Bi-weekly',
    monthly: 'Monthly',
  };
  return labels[frequency];
};

// Helper to generate new group
export const createNewGroup = (
  name: string,
  description: string,
  contributionAmount: number,
  frequency: AjoGroup['frequency'],
  members: Member[],
  color: string
): AjoGroup => {
  const totalCycles = members.length;
  const today = new Date();

  const getNextPayoutDate = () => {
    const date = new Date(today);
    switch (frequency) {
      case 'daily':
        date.setDate(date.getDate() + 1);
        break;
      case 'weekly':
        date.setDate(date.getDate() + 7);
        break;
      case 'biweekly':
        date.setDate(date.getDate() + 14);
        break;
      case 'monthly':
        date.setMonth(date.getMonth() + 1);
        break;
    }
    return date.toISOString().split('T')[0];
  };

  return {
    id: generateId(),
    name,
    description,
    contributionAmount,
    frequency,
    members,
    contributions: [],
    payouts: [],
    currentCycle: 1,
    totalCycles,
    startDate: today.toISOString().split('T')[0],
    nextPayoutDate: getNextPayoutDate(),
    nextPayoutMemberId: members[0]?.id || '',
    createdAt: today.toISOString().split('T')[0],
    color,
  };
};

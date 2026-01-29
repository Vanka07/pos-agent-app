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
  user: User;
  groups: AjoGroup[];
  activities: Activity[];

  // Actions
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
}

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 15);

// Mock data for initial state
const mockMembers: Member[] = [
  { id: '1', name: 'Chioma Okonkwo', phone: '+234 803 123 4567', isAdmin: true },
  { id: '2', name: 'Emeka Nnamdi', phone: '+234 805 234 5678' },
  { id: '3', name: 'Fatima Bello', phone: '+234 807 345 6789' },
  { id: '4', name: 'Oluwaseun Adeyemi', phone: '+234 809 456 7890' },
  { id: '5', name: 'Ngozi Eze', phone: '+234 802 567 8901' },
];

const mockContributions: Contribution[] = [
  { id: 'c1', memberId: '1', amount: 50000, date: '2025-01-15', cycleNumber: 1, status: 'paid' },
  { id: 'c2', memberId: '2', amount: 50000, date: '2025-01-15', cycleNumber: 1, status: 'paid' },
  { id: 'c3', memberId: '3', amount: 50000, date: '2025-01-15', cycleNumber: 1, status: 'paid' },
  { id: 'c4', memberId: '4', amount: 50000, date: '2025-01-15', cycleNumber: 1, status: 'pending' },
  { id: 'c5', memberId: '5', amount: 50000, date: '2025-01-15', cycleNumber: 1, status: 'pending' },
];

const mockGroups: AjoGroup[] = [
  {
    id: 'g1',
    name: 'Market Women Savings',
    description: 'Weekly savings for Balogun market traders',
    contributionAmount: 50000,
    frequency: 'weekly',
    members: mockMembers,
    contributions: mockContributions,
    payouts: [{ id: 'p1', memberId: '1', amount: 250000, date: '2025-01-22', cycleNumber: 1, status: 'completed' }],
    currentCycle: 2,
    totalCycles: 5,
    startDate: '2025-01-15',
    nextPayoutDate: '2025-01-29',
    nextPayoutMemberId: '2',
    createdAt: '2025-01-10',
    color: '#10B981',
  },
  {
    id: 'g2',
    name: 'Office Friends Ajo',
    description: 'Monthly contribution for work colleagues',
    contributionAmount: 100000,
    frequency: 'monthly',
    members: mockMembers.slice(0, 4),
    contributions: [],
    payouts: [],
    currentCycle: 1,
    totalCycles: 4,
    startDate: '2025-02-01',
    nextPayoutDate: '2025-02-28',
    nextPayoutMemberId: '1',
    createdAt: '2025-01-20',
    color: '#F59E0B',
  },
  {
    id: 'g3',
    name: 'Family Esusu',
    description: 'Bi-weekly family savings circle',
    contributionAmount: 25000,
    frequency: 'biweekly',
    members: mockMembers.slice(0, 3),
    contributions: [],
    payouts: [],
    currentCycle: 1,
    totalCycles: 3,
    startDate: '2025-01-20',
    nextPayoutDate: '2025-02-03',
    nextPayoutMemberId: '1',
    createdAt: '2025-01-18',
    color: '#8B5CF6',
  },
];

const mockActivities: Activity[] = [
  {
    id: 'a1',
    type: 'contribution',
    groupId: 'g1',
    groupName: 'Market Women Savings',
    memberId: '1',
    memberName: 'Chioma Okonkwo',
    amount: 50000,
    date: '2025-01-28',
    description: 'Chioma paid ₦50,000 contribution',
  },
  {
    id: 'a2',
    type: 'payout',
    groupId: 'g1',
    groupName: 'Market Women Savings',
    memberId: '1',
    memberName: 'Chioma Okonkwo',
    amount: 250000,
    date: '2025-01-22',
    description: 'Chioma received ₦250,000 payout',
  },
  {
    id: 'a3',
    type: 'join',
    groupId: 'g2',
    groupName: 'Office Friends Ajo',
    memberId: '4',
    memberName: 'Oluwaseun Adeyemi',
    date: '2025-01-21',
    description: 'Oluwaseun joined the group',
  },
  {
    id: 'a4',
    type: 'create',
    groupId: 'g3',
    groupName: 'Family Esusu',
    date: '2025-01-18',
    description: 'You created Family Esusu',
  },
];

const mockUser: User = {
  id: 'u1',
  name: 'Chioma Okonkwo',
  phone: '+234 803 123 4567',
  totalSaved: 350000,
  totalReceived: 250000,
};

export const useAjoStore = create<AjoStore>()(
  persist(
    (set) => ({
      user: mockUser,
      groups: mockGroups,
      activities: mockActivities,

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
            user: {
              ...state.user,
              totalSaved: state.user.totalSaved + contribution.amount,
            },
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
            user: {
              ...state.user,
              totalReceived: state.user.totalReceived + payout.amount,
            },
          };
        }),

      addActivity: (activity) =>
        set((state) => ({
          activities: [activity, ...state.activities],
        })),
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

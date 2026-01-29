import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Search,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useState } from 'react';
import {
  usePOSStore,
  formatNaira,
  getTransactionTypeLabel,
  getTransactionTypeColor,
  getTimeFromTimestamp,
  formatDate,
  type Transaction,
  type TransactionType,
} from '@/lib/pos-store';
import { cn } from '@/lib/cn';

type FilterType = 'all' | 'withdrawal' | 'deposit' | 'transfer' | 'bills';

export default function TransactionsScreen() {
  const router = useRouter();
  const transactions = usePOSStore((s) => s.transactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'withdrawal', label: 'Withdrawals' },
    { key: 'deposit', label: 'Deposits' },
    { key: 'transfer', label: 'Transfers' },
    { key: 'bills', label: 'Bills' },
  ];

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customerName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || t.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((acc, transaction) => {
    const date = transaction.timestamp.split('T')[0];
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'successful':
        return <CheckCircle size={14} color="#10B981" />;
      case 'failed':
        return <XCircle size={14} color="#EF4444" />;
      case 'pending':
        return <Clock size={14} color="#F59E0B" />;
    }
  };

  const getTransactionIcon = (type: TransactionType) => {
    switch (type) {
      case 'withdrawal':
        return <ArrowDownLeft size={18} color={getTransactionTypeColor(type)} />;
      case 'deposit':
        return <ArrowUpRight size={18} color={getTransactionTypeColor(type)} />;
      default:
        return <RefreshCw size={18} color={getTransactionTypeColor(type)} />;
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-4 pb-2 flex-row items-center justify-between"
        >
          <Text className="text-white text-2xl font-bold">Transactions</Text>
          <Pressable
            onPress={() => router.push({ pathname: '/new-transaction', params: { type: 'withdrawal' } })}
            className="w-12 h-12 rounded-full bg-[#10B981] items-center justify-center"
          >
            <Plus size={24} color="#fff" />
          </Pressable>
        </Animated.View>

        {/* Search Bar */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          className="mx-5 mt-4"
        >
          <View className="flex-row items-center bg-[#1A1F2E] rounded-xl px-4 py-3">
            <Search size={20} color="#6B7280" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by reference or customer..."
              placeholderTextColor="#6B7280"
              className="flex-1 ml-3 text-white text-base"
            />
          </View>
        </Animated.View>

        {/* Filter Pills */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(500)}
          className="mt-4"
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
            style={{ flexGrow: 0 }}
          >
            {filters.map((filter) => (
              <Pressable
                key={filter.key}
                onPress={() => setActiveFilter(filter.key)}
                className={cn(
                  "px-4 py-2 rounded-full",
                  activeFilter === filter.key ? "bg-[#3B82F6]" : "bg-[#1A1F2E]"
                )}
              >
                <Text
                  className={cn(
                    "text-sm font-medium",
                    activeFilter === filter.key ? "text-white" : "text-gray-400"
                  )}
                >
                  {filter.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Transactions List */}
        <ScrollView
          className="flex-1 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        >
          {filteredTransactions.length === 0 ? (
            <View className="flex-1 items-center justify-center py-20">
              <View className="w-20 h-20 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
                <RefreshCw size={32} color="#6B7280" />
              </View>
              <Text className="text-gray-400 text-base">No transactions found</Text>
              <Pressable
                onPress={() => router.push({ pathname: '/new-transaction', params: { type: 'withdrawal' } })}
                className="mt-4 bg-[#10B981] px-6 py-3 rounded-full"
              >
                <Text className="text-white font-semibold">Add Transaction</Text>
              </Pressable>
            </View>
          ) : (
            Object.entries(groupedTransactions).map(([date, dayTransactions], groupIndex) => (
              <Animated.View
                key={date}
                entering={FadeInUp.delay(400 + groupIndex * 100).duration(400)}
              >
                <Text className="text-gray-400 text-sm font-medium mb-3 mt-4 first:mt-0">
                  {formatDate(date)}
                </Text>
                <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
                  {dayTransactions.map((transaction, index) => (
                    <Pressable
                      key={transaction.id}
                      onPress={() => router.push(`/transaction/${transaction.id}`)}
                      className={cn(
                        "flex-row items-center p-4",
                        index !== dayTransactions.length - 1 && "border-b border-white/5"
                      )}
                    >
                      <View
                        className="w-10 h-10 rounded-full items-center justify-center mr-3"
                        style={{ backgroundColor: `${getTransactionTypeColor(transaction.type)}20` }}
                      >
                        {getTransactionIcon(transaction.type)}
                      </View>
                      <View className="flex-1">
                        <View className="flex-row items-center">
                          <Text className="text-white font-medium">
                            {getTransactionTypeLabel(transaction.type)}
                          </Text>
                          <View className="ml-2">
                            {getStatusIcon(transaction.status)}
                          </View>
                        </View>
                        <Text className="text-gray-500 text-xs mt-0.5">
                          {getTimeFromTimestamp(transaction.timestamp)} • {transaction.reference}
                        </Text>
                      </View>
                      <View className="items-end">
                        <Text className="text-white font-semibold">
                          {formatNaira(transaction.amount)}
                        </Text>
                        <Text className="text-[#10B981] text-xs">
                          Fee: {formatNaira(transaction.fee)}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </Animated.View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

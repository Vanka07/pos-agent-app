import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Plus,
  RefreshCw,
  Banknote,
  Settings,
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import {
  usePOSStore,
  formatNaira,
  getTransactionTypeLabel,
  getTransactionTypeColor,
  getTimeFromTimestamp,
} from '@/lib/pos-store';
import { cn } from '@/lib/cn';

export default function DashboardScreen() {
  const router = useRouter();
  const agent = usePOSStore((s) => s.agent);
  const transactions = usePOSStore((s) => s.transactions);
  const getTodayTransactions = usePOSStore((s) => s.getTodayTransactions);
  const getTodayEarnings = usePOSStore((s) => s.getTodayEarnings);

  const todayTransactions = getTodayTransactions();
  const todayEarnings = getTodayEarnings();
  const floatBalance = agent?.floatBalance ?? 0;
  const cashOnHand = agent?.cashOnHand ?? 0;
  const dailyTarget = agent?.dailyTarget ?? 50000;

  const targetProgress = Math.min((todayEarnings / dailyTarget) * 100, 100);
  const isLowFloat = floatBalance < 50000;

  const recentTransactions = todayTransactions.slice(0, 5);

  // Dynamic greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    { icon: ArrowDownLeft, label: 'Withdrawal', color: '#10B981', type: 'withdrawal' },
    { icon: ArrowUpRight, label: 'Deposit', color: '#3B82F6', type: 'deposit' },
    { icon: RefreshCw, label: 'Transfer', color: '#8B5CF6', type: 'transfer' },
    { icon: Banknote, label: 'Bills', color: '#F59E0B', type: 'bills' },
  ];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="px-5 pt-4 pb-2 flex-row items-center justify-between"
          >
            <View>
              <Text className="text-gray-400 text-sm">{getGreeting()},</Text>
              <Text className="text-white text-xl font-bold">{agent?.name ?? 'Agent'}</Text>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="bg-[#10B981]/20 px-3 py-1 rounded-full">
                <Text className="text-[#10B981] text-xs font-medium">Online</Text>
              </View>
              <Pressable
                onPress={() => router.push('/settings')}
                className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
              >
                <Settings size={18} color="#9CA3AF" />
              </Pressable>
            </View>
          </Animated.View>

          {/* Float Balance Card */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-4"
          >
            <LinearGradient
              colors={['#1E3A5F', '#0F2744']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 20 }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-white/70 text-sm">Float Balance</Text>
                  <Text className="text-white text-3xl font-bold mt-1">{formatNaira(floatBalance)}</Text>
                </View>
                <Pressable
                  onPress={() => router.push('/reload-float')}
                  className="bg-white/20 px-4 py-2 rounded-full flex-row items-center"
                >
                  <Plus size={16} color="#fff" />
                  <Text className="text-white font-medium ml-1">Reload</Text>
                </Pressable>
              </View>

              {/* Low Float Warning */}
              {isLowFloat && (
                <View className="bg-[#F59E0B]/20 border border-[#F59E0B]/30 rounded-xl p-3 flex-row items-center mb-4">
                  <AlertTriangle size={18} color="#F59E0B" />
                  <Text className="text-[#F59E0B] text-sm ml-2 flex-1">
                    Float is running low. Consider reloading soon.
                  </Text>
                </View>
              )}

              <View className="flex-row gap-4">
                <View className="flex-1 bg-white/10 rounded-xl p-3">
                  <Text className="text-white/60 text-xs">Cash on Hand</Text>
                  <Text className="text-white text-lg font-semibold mt-1">{formatNaira(cashOnHand)}</Text>
                </View>
                <View className="flex-1 bg-white/10 rounded-xl p-3">
                  <Text className="text-white/60 text-xs">Today's Earnings</Text>
                  <Text className="text-[#10B981] text-lg font-semibold mt-1">{formatNaira(todayEarnings)}</Text>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Daily Target Progress */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-4 bg-[#1A1F2E] rounded-2xl p-4"
          >
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center">
                <TrendingUp size={18} color="#10B981" />
                <Text className="text-white font-medium ml-2">Daily Target</Text>
              </View>
              <Text className="text-gray-400 text-sm">
                {formatNaira(todayEarnings)} / {formatNaira(dailyTarget)}
              </Text>
            </View>
            <View className="h-3 bg-white/10 rounded-full overflow-hidden">
              <View
                className="h-full rounded-full"
                style={{
                  width: `${targetProgress}%`,
                  backgroundColor: targetProgress >= 100 ? '#10B981' : '#3B82F6',
                }}
              />
            </View>
            <Text className="text-gray-500 text-xs mt-2">
              {targetProgress >= 100
                ? 'Target achieved! Great work!'
                : `${Math.round(targetProgress)}% complete - ${formatNaira(dailyTarget - todayEarnings)} to go`}
            </Text>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mt-6"
          >
            <Text className="text-white text-lg font-semibold px-5 mb-3">Quick Actions</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
              style={{ flexGrow: 0 }}
            >
              {quickActions.map((action, index) => (
                <Animated.View
                  key={action.label}
                  entering={FadeInRight.delay(500 + index * 100).duration(400)}
                >
                  <Pressable
                    onPress={() => router.push({ pathname: '/new-transaction', params: { type: action.type } })}
                    className="items-center"
                  >
                    <View
                      className="w-16 h-16 rounded-2xl items-center justify-center mb-2"
                      style={{ backgroundColor: `${action.color}20` }}
                    >
                      <action.icon size={28} color={action.color} />
                    </View>
                    <Text className="text-white text-xs font-medium">{action.label}</Text>
                  </Pressable>
                </Animated.View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Today's Summary */}
          <Animated.View
            entering={FadeInDown.delay(600).duration(500)}
            className="mx-5 mt-6 flex-row gap-3"
          >
            <View className="flex-1 bg-[#10B981]/20 rounded-2xl p-4">
              <ArrowDownLeft size={20} color="#10B981" />
              <Text className="text-white text-xl font-bold mt-2">
                {todayTransactions.filter((t) => t.type === 'withdrawal').length}
              </Text>
              <Text className="text-gray-400 text-xs">Withdrawals</Text>
            </View>
            <View className="flex-1 bg-[#3B82F6]/20 rounded-2xl p-4">
              <ArrowUpRight size={20} color="#3B82F6" />
              <Text className="text-white text-xl font-bold mt-2">
                {todayTransactions.filter((t) => t.type === 'deposit').length}
              </Text>
              <Text className="text-gray-400 text-xs">Deposits</Text>
            </View>
            <View className="flex-1 bg-[#8B5CF6]/20 rounded-2xl p-4">
              <RefreshCw size={20} color="#8B5CF6" />
              <Text className="text-white text-xl font-bold mt-2">
                {todayTransactions.filter((t) => t.type === 'transfer' || t.type === 'bills' || t.type === 'airtime').length}
              </Text>
              <Text className="text-gray-400 text-xs">Others</Text>
            </View>
          </Animated.View>

          {/* Getting Started Guide - Show only when no transactions */}
          {transactions.length === 0 && (
            <Animated.View
              entering={FadeInDown.delay(700).duration(500)}
              className="mx-5 mt-6"
            >
              <Text className="text-white text-lg font-semibold mb-3">Getting Started</Text>
              <View className="bg-[#1A1F2E] rounded-2xl p-4">
                <Text className="text-gray-400 mb-4">
                  Welcome to POSBook! Here's how to use the app:
                </Text>

                {/* Step 1 */}
                <View className="flex-row mb-4">
                  <View className="w-8 h-8 rounded-full bg-[#10B981] items-center justify-center mr-3">
                    <Text className="text-white font-bold">1</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">Record Transactions</Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      Use the Quick Actions above to log withdrawals, deposits, transfers and bill payments as customers come
                    </Text>
                  </View>
                </View>

                {/* Step 2 */}
                <View className="flex-row mb-4">
                  <View className="w-8 h-8 rounded-full bg-[#3B82F6] items-center justify-center mr-3">
                    <Text className="text-white font-bold">2</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">Reload Float When Low</Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      Tap "Reload" on your float card when running low. Record every reload for accurate tracking
                    </Text>
                  </View>
                </View>

                {/* Step 3 */}
                <View className="flex-row mb-4">
                  <View className="w-8 h-8 rounded-full bg-[#8B5CF6] items-center justify-center mr-3">
                    <Text className="text-white font-bold">3</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">Reconcile Daily</Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      Go to Reconcile tab at end of day. Close your day and verify your actual cash matches expected balance
                    </Text>
                  </View>
                </View>

                {/* Step 4 */}
                <View className="flex-row">
                  <View className="w-8 h-8 rounded-full bg-[#F59E0B] items-center justify-center mr-3">
                    <Text className="text-white font-bold">4</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">Track Your Earnings</Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      Your fees are tracked automatically. Watch your daily earnings grow and hit your targets!
                    </Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          )}

          {/* Recent Transactions */}
          <Animated.View
            entering={FadeInDown.delay(transactions.length === 0 ? 800 : 700).duration(500)}
            className="mt-6 px-5 pb-8"
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-white text-lg font-semibold">Recent Transactions</Text>
              {recentTransactions.length > 0 && (
                <Pressable
                  onPress={() => router.push('/(tabs)/transactions')}
                  className="flex-row items-center"
                >
                  <Text className="text-[#3B82F6] text-sm mr-1">See All</Text>
                  <ChevronRight size={16} color="#3B82F6" />
                </Pressable>
              )}
            </View>

            {recentTransactions.length === 0 ? (
              <View className="bg-[#1A1F2E] rounded-2xl p-8 items-center">
                <Wallet size={40} color="#6B7280" />
                <Text className="text-gray-400 mt-3 text-center">No transactions yet today</Text>
                <Text className="text-gray-500 text-sm mt-1 text-center">Tap a Quick Action above to get started</Text>
                <Pressable
                  onPress={() => router.push({ pathname: '/new-transaction', params: { type: 'withdrawal' } })}
                  className="mt-4 bg-[#10B981] px-6 py-3 rounded-full"
                >
                  <Text className="text-white font-semibold">Record First Transaction</Text>
                </Pressable>
              </View>
            ) : (
              <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
                {recentTransactions.map((transaction, index) => (
                  <Pressable
                    key={transaction.id}
                    onPress={() => router.push(`/transaction/${transaction.id}`)}
                    className={cn(
                      "flex-row items-center p-4",
                      index !== recentTransactions.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: `${getTransactionTypeColor(transaction.type)}20` }}
                    >
                      {transaction.type === 'withdrawal' && (
                        <ArrowDownLeft size={18} color={getTransactionTypeColor(transaction.type)} />
                      )}
                      {transaction.type === 'deposit' && (
                        <ArrowUpRight size={18} color={getTransactionTypeColor(transaction.type)} />
                      )}
                      {(transaction.type === 'transfer' || transaction.type === 'bills' || transaction.type === 'airtime') && (
                        <RefreshCw size={18} color={getTransactionTypeColor(transaction.type)} />
                      )}
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-medium">
                        {getTransactionTypeLabel(transaction.type)}
                      </Text>
                      <Text className="text-gray-500 text-xs mt-0.5">
                        {getTimeFromTimestamp(transaction.timestamp)} • {transaction.reference}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-white font-semibold">{formatNaira(transaction.amount)}</Text>
                      <Text className="text-[#10B981] text-xs">+{formatNaira(transaction.fee)}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

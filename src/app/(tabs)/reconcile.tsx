import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  CheckCircle,
  Clock,
  AlertTriangle,
  ChevronRight,
  Calendar,
  TrendingUp,
  TrendingDown,
  X,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { usePOSStore, formatNaira, formatDate } from '@/lib/pos-store';
import { cn } from '@/lib/cn';
import * as Haptics from 'expo-haptics';

export default function ReconcileScreen() {
  const router = useRouter();
  const agent = usePOSStore((s) => s.agent);
  const reconciliations = usePOSStore((s) => s.reconciliations);
  const transactions = usePOSStore((s) => s.transactions);
  const getTodayTransactions = usePOSStore((s) => s.getTodayTransactions);
  const getTodayEarnings = usePOSStore((s) => s.getTodayEarnings);
  const startDay = usePOSStore((s) => s.startDay);
  const closeDay = usePOSStore((s) => s.closeDay);

  const [showCloseModal, setShowCloseModal] = useState(false);
  const [closingBalance, setClosingBalance] = useState('');
  const [closingNotes, setClosingNotes] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const todayReconciliation = reconciliations.find((r) => r.date === today);
  const todayTransactions = getTodayTransactions();
  const todayEarnings = getTodayEarnings();

  const floatBalance = agent?.floatBalance ?? 0;
  const cashOnHand = agent?.cashOnHand ?? 0;

  // Calculate today's stats
  const todayWithdrawals = todayTransactions
    .filter((t) => t.type === 'withdrawal' && t.status === 'successful')
    .reduce((sum, t) => sum + t.amount, 0);

  const todayDeposits = todayTransactions
    .filter((t) => t.type === 'deposit' && t.status === 'successful')
    .reduce((sum, t) => sum + t.amount, 0);

  const handleStartDay = () => {
    startDay(floatBalance + cashOnHand);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleCloseDay = () => {
    if (!closingBalance) return;

    closeDay(parseInt(closingBalance), closingNotes);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowCloseModal(false);
    setClosingBalance('');
    setClosingNotes('');
  };

  const pastReconciliations = reconciliations.filter((r) => r.date !== today).slice(0, 7);

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="px-5 pt-4 pb-2"
          >
            <Text className="text-white text-2xl font-bold">Daily Reconciliation</Text>
            <Text className="text-gray-400 text-sm mt-1">
              Track and close your daily transactions
            </Text>
          </Animated.View>

          {/* Today's Status Card */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-4"
          >
            <LinearGradient
              colors={todayReconciliation?.isClosed ? ['#065F46', '#064E3B'] : ['#1E3A5F', '#0F2744']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 20 }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Calendar size={20} color="#fff" />
                  <Text className="text-white font-semibold ml-2">Today</Text>
                </View>
                <View
                  className={cn(
                    "px-3 py-1 rounded-full",
                    todayReconciliation?.isClosed ? "bg-[#10B981]/30" : "bg-[#F59E0B]/30"
                  )}
                >
                  <Text
                    className={cn(
                      "text-xs font-medium",
                      todayReconciliation?.isClosed ? "text-[#10B981]" : "text-[#F59E0B]"
                    )}
                  >
                    {todayReconciliation?.isClosed ? 'Closed' : todayReconciliation ? 'In Progress' : 'Not Started'}
                  </Text>
                </View>
              </View>

              {/* Stats */}
              <View className="flex-row gap-4 mb-4">
                <View className="flex-1 bg-white/10 rounded-xl p-3">
                  <Text className="text-white/60 text-xs">Transactions</Text>
                  <Text className="text-white text-xl font-bold mt-1">{todayTransactions.length}</Text>
                </View>
                <View className="flex-1 bg-white/10 rounded-xl p-3">
                  <Text className="text-white/60 text-xs">Earnings</Text>
                  <Text className="text-[#10B981] text-xl font-bold mt-1">{formatNaira(todayEarnings)}</Text>
                </View>
              </View>

              {/* Action Button */}
              {!todayReconciliation ? (
                <Pressable
                  onPress={handleStartDay}
                  className="bg-[#10B981] py-3 rounded-xl items-center"
                >
                  <Text className="text-white font-semibold">Start Day</Text>
                </Pressable>
              ) : !todayReconciliation.isClosed ? (
                <Pressable
                  onPress={() => setShowCloseModal(true)}
                  className="bg-[#F59E0B] py-3 rounded-xl items-center"
                >
                  <Text className="text-white font-semibold">Close Day</Text>
                </Pressable>
              ) : (
                <View className="flex-row items-center justify-center py-3">
                  <CheckCircle size={20} color="#10B981" />
                  <Text className="text-[#10B981] font-semibold ml-2">Day Closed Successfully</Text>
                </View>
              )}
            </LinearGradient>
          </Animated.View>

          {/* Today's Breakdown */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-4"
          >
            <Text className="text-white text-lg font-semibold mb-3">Today's Breakdown</Text>
            <View className="bg-[#1A1F2E] rounded-2xl p-4">
              <View className="flex-row items-center justify-between py-3 border-b border-white/5">
                <View className="flex-row items-center">
                  <TrendingDown size={18} color="#10B981" />
                  <Text className="text-gray-400 ml-2">Total Withdrawals</Text>
                </View>
                <Text className="text-white font-semibold">{formatNaira(todayWithdrawals)}</Text>
              </View>
              <View className="flex-row items-center justify-between py-3 border-b border-white/5">
                <View className="flex-row items-center">
                  <TrendingUp size={18} color="#3B82F6" />
                  <Text className="text-gray-400 ml-2">Total Deposits</Text>
                </View>
                <Text className="text-white font-semibold">{formatNaira(todayDeposits)}</Text>
              </View>
              <View className="flex-row items-center justify-between py-3 border-b border-white/5">
                <View className="flex-row items-center">
                  <CheckCircle size={18} color="#10B981" />
                  <Text className="text-gray-400 ml-2">Successful</Text>
                </View>
                <Text className="text-white font-semibold">
                  {todayTransactions.filter((t) => t.status === 'successful').length}
                </Text>
              </View>
              <View className="flex-row items-center justify-between py-3">
                <View className="flex-row items-center">
                  <AlertTriangle size={18} color="#EF4444" />
                  <Text className="text-gray-400 ml-2">Failed</Text>
                </View>
                <Text className="text-white font-semibold">
                  {todayTransactions.filter((t) => t.status === 'failed').length}
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Past Reconciliations */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mt-6 px-5 pb-8"
          >
            <Text className="text-white text-lg font-semibold mb-3">History</Text>

            {pastReconciliations.length === 0 ? (
              <View className="bg-[#1A1F2E] rounded-2xl p-8 items-center">
                <Calendar size={40} color="#6B7280" />
                <Text className="text-gray-400 mt-3">No past reconciliations yet</Text>
              </View>
            ) : (
              <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
                {pastReconciliations.map((rec, index) => (
                  <Pressable
                    key={rec.id}
                    className={cn(
                      "flex-row items-center p-4",
                      index !== pastReconciliations.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <View
                      className={cn(
                        "w-10 h-10 rounded-full items-center justify-center mr-3",
                        rec.isClosed ? "bg-[#10B981]/20" : "bg-[#F59E0B]/20"
                      )}
                    >
                      {rec.isClosed ? (
                        <CheckCircle size={18} color="#10B981" />
                      ) : (
                        <Clock size={18} color="#F59E0B" />
                      )}
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-medium">{formatDate(rec.date)}</Text>
                      <Text className="text-gray-500 text-xs mt-0.5">
                        {rec.totalTransactions} transactions • {formatNaira(rec.totalFees)} earned
                      </Text>
                    </View>
                    {rec.discrepancy !== 0 && (
                      <View
                        className={cn(
                          "px-2 py-1 rounded-full mr-2",
                          rec.discrepancy > 0 ? "bg-[#10B981]/20" : "bg-[#EF4444]/20"
                        )}
                      >
                        <Text
                          className={cn(
                            "text-xs font-medium",
                            rec.discrepancy > 0 ? "text-[#10B981]" : "text-[#EF4444]"
                          )}
                        >
                          {rec.discrepancy > 0 ? '+' : ''}{formatNaira(rec.discrepancy)}
                        </Text>
                      </View>
                    )}
                    <ChevronRight size={18} color="#6B7280" />
                  </Pressable>
                ))}
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Close Day Modal */}
      <Modal
        visible={showCloseModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCloseModal(false)}
      >
        <View className="flex-1 bg-black/70 justify-center items-center px-5">
          <View className="bg-[#1A1F2E] rounded-2xl p-6 w-full max-w-sm">
            {/* Close Button */}
            <Pressable
              onPress={() => setShowCloseModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 items-center justify-center"
            >
              <X size={18} color="#9CA3AF" />
            </Pressable>

            {/* Icon */}
            <View className="w-16 h-16 rounded-full bg-[#F59E0B]/20 items-center justify-center self-center mb-4">
              <CheckCircle size={32} color="#F59E0B" />
            </View>

            {/* Content */}
            <Text className="text-white text-xl font-bold text-center mb-2">
              Close Day
            </Text>
            <Text className="text-gray-400 text-center mb-6">
              Enter your actual closing balance to reconcile
            </Text>

            {/* Expected Balance */}
            <View className="bg-[#0A0F1C] rounded-xl p-3 mb-4">
              <Text className="text-gray-400 text-xs">Expected Balance</Text>
              <Text className="text-white text-lg font-bold">
                {formatNaira((todayReconciliation?.openingBalance ?? 0) + todayEarnings)}
              </Text>
            </View>

            {/* Closing Balance Input */}
            <View className="mb-4">
              <Text className="text-gray-400 text-sm mb-2">Actual Closing Balance</Text>
              <View className="flex-row items-center bg-[#0A0F1C] rounded-xl px-4">
                <Text className="text-white text-xl font-bold">₦</Text>
                <TextInput
                  value={closingBalance}
                  onChangeText={setClosingBalance}
                  placeholder="0"
                  placeholderTextColor="#6B7280"
                  keyboardType="numeric"
                  className="flex-1 py-4 ml-2 text-white text-xl font-bold"
                />
              </View>
            </View>

            {/* Notes Input */}
            <View className="mb-6">
              <Text className="text-gray-400 text-sm mb-2">Notes (optional)</Text>
              <TextInput
                value={closingNotes}
                onChangeText={setClosingNotes}
                placeholder="Any discrepancy notes..."
                placeholderTextColor="#6B7280"
                multiline
                className="bg-[#0A0F1C] rounded-xl px-4 py-3 text-white"
              />
            </View>

            {/* Buttons */}
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => setShowCloseModal(false)}
                className="flex-1 py-3 rounded-xl bg-white/10"
              >
                <Text className="text-white text-center font-semibold">Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleCloseDay}
                disabled={!closingBalance}
                className={cn(
                  "flex-1 py-3 rounded-xl",
                  closingBalance ? "bg-[#F59E0B]" : "bg-[#F59E0B]/30"
                )}
              >
                <Text className="text-white text-center font-semibold">Close Day</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

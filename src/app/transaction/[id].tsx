import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, RefreshCw, CheckCircle, XCircle, Clock, Copy } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { usePOSStore, formatNaira, getTransactionTypeLabel, getTransactionTypeColor, getTimeFromTimestamp } from '@/lib/pos-store';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';

// Helper to get date from timestamp
const getDateFromTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export default function TransactionDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const transactions = usePOSStore((s) => s.transactions);

  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) {
    return (
      <View className="flex-1 bg-[#0A0F1C] items-center justify-center">
        <Text className="text-gray-400">Transaction not found</Text>
        <Pressable
          onPress={() => router.back()}
          className="mt-4 bg-[#3B82F6] px-6 py-3 rounded-full"
        >
          <Text className="text-white font-semibold">Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const color = getTransactionTypeColor(transaction.type);

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const getStatusIcon = () => {
    switch (transaction.status) {
      case 'successful':
        return <CheckCircle size={24} color="#10B981" />;
      case 'failed':
        return <XCircle size={24} color="#EF4444" />;
      case 'pending':
        return <Clock size={24} color="#F59E0B" />;
    }
  };

  const getStatusColor = () => {
    switch (transaction.status) {
      case 'successful':
        return '#10B981';
      case 'failed':
        return '#EF4444';
      case 'pending':
        return '#F59E0B';
    }
  };

  const getTransactionIcon = () => {
    switch (transaction.type) {
      case 'withdrawal':
        return <ArrowDownLeft size={32} color={color} />;
      case 'deposit':
        return <ArrowUpRight size={32} color={color} />;
      default:
        return <RefreshCw size={32} color={color} />;
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-2 pb-4 flex-row items-center"
        >
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-[#1A1F2E] items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <Text className="text-white text-xl font-bold">Transaction Details</Text>
        </Animated.View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
        >
          {/* Transaction Header */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="items-center py-8"
          >
            <View
              className="w-20 h-20 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: `${color}20` }}
            >
              {getTransactionIcon()}
            </View>
            <Text className="text-white text-3xl font-bold">{formatNaira(transaction.amount)}</Text>
            <Text className="text-gray-400 mt-1">{getTransactionTypeLabel(transaction.type)}</Text>

            {/* Status Badge */}
            <View
              className="flex-row items-center mt-4 px-4 py-2 rounded-full"
              style={{ backgroundColor: `${getStatusColor()}20` }}
            >
              {getStatusIcon()}
              <Text
                className="ml-2 font-semibold capitalize"
                style={{ color: getStatusColor() }}
              >
                {transaction.status}
              </Text>
            </View>
          </Animated.View>

          {/* Details Card */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="bg-[#1A1F2E] rounded-2xl overflow-hidden"
          >
            {/* Reference */}
            <Pressable
              onPress={() => copyToClipboard(transaction.reference)}
              className="flex-row items-center justify-between p-4 border-b border-white/5"
            >
              <View>
                <Text className="text-gray-400 text-sm">Reference</Text>
                <Text className="text-white font-medium mt-1">{transaction.reference}</Text>
              </View>
              <Copy size={18} color="#6B7280" />
            </Pressable>

            {/* Date & Time */}
            <View className="flex-row p-4 border-b border-white/5">
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Date</Text>
                <Text className="text-white font-medium mt-1">{getDateFromTimestamp(transaction.timestamp)}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Time</Text>
                <Text className="text-white font-medium mt-1">{getTimeFromTimestamp(transaction.timestamp)}</Text>
              </View>
            </View>

            {/* Amount & Fee */}
            <View className="flex-row p-4 border-b border-white/5">
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Amount</Text>
                <Text className="text-white font-medium mt-1">{formatNaira(transaction.amount)}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-sm">Fee Earned</Text>
                <Text className="text-[#10B981] font-medium mt-1">+{formatNaira(transaction.fee)}</Text>
              </View>
            </View>

            {/* Customer Name */}
            {transaction.customerName && (
              <View className="p-4 border-b border-white/5">
                <Text className="text-gray-400 text-sm">Customer Name</Text>
                <Text className="text-white font-medium mt-1">{transaction.customerName}</Text>
              </View>
            )}

            {/* Customer Phone */}
            {transaction.customerPhone && (
              <Pressable
                onPress={() => copyToClipboard(transaction.customerPhone!)}
                className="flex-row items-center justify-between p-4 border-b border-white/5"
              >
                <View>
                  <Text className="text-gray-400 text-sm">Customer Phone</Text>
                  <Text className="text-white font-medium mt-1">{transaction.customerPhone}</Text>
                </View>
                <Copy size={18} color="#6B7280" />
              </Pressable>
            )}

            {/* Note */}
            {transaction.note && (
              <View className="p-4">
                <Text className="text-gray-400 text-sm">Note</Text>
                <Text className="text-white font-medium mt-1">{transaction.note}</Text>
              </View>
            )}
          </Animated.View>

          {/* Balance Impact */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mt-4 bg-[#1A1F2E] rounded-2xl p-4"
          >
            <Text className="text-gray-400 text-sm mb-3">Balance Impact</Text>

            {transaction.type === 'withdrawal' && (
              <View className="flex-row items-center justify-between">
                <Text className="text-white">Float decreased by</Text>
                <Text className="text-[#EF4444] font-semibold">-{formatNaira(transaction.amount)}</Text>
              </View>
            )}
            {transaction.type === 'withdrawal' && (
              <View className="flex-row items-center justify-between mt-2">
                <Text className="text-white">Cash on hand increased by</Text>
                <Text className="text-[#10B981] font-semibold">+{formatNaira(transaction.amount)}</Text>
              </View>
            )}

            {transaction.type === 'deposit' && (
              <View className="flex-row items-center justify-between">
                <Text className="text-white">Float increased by</Text>
                <Text className="text-[#10B981] font-semibold">+{formatNaira(transaction.amount)}</Text>
              </View>
            )}
            {transaction.type === 'deposit' && (
              <View className="flex-row items-center justify-between mt-2">
                <Text className="text-white">Cash on hand decreased by</Text>
                <Text className="text-[#EF4444] font-semibold">-{formatNaira(transaction.amount)}</Text>
              </View>
            )}

            {(transaction.type === 'transfer' || transaction.type === 'bills' || transaction.type === 'airtime') && (
              <View className="flex-row items-center justify-between">
                <Text className="text-white">Float decreased by</Text>
                <Text className="text-[#EF4444] font-semibold">-{formatNaira(transaction.amount)}</Text>
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

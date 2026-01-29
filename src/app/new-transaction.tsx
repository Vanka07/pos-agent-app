import { View, Text, ScrollView, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, RefreshCw, Banknote, Smartphone, CheckCircle } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import {
  usePOSStore,
  formatNaira,
  generateReference,
  type TransactionType,
} from '@/lib/pos-store';
import { cn } from '@/lib/cn';
import * as Haptics from 'expo-haptics';

const TRANSACTION_CONFIG: Record<TransactionType, { icon: any; color: string; label: string; defaultFee: number }> = {
  withdrawal: { icon: ArrowDownLeft, color: '#10B981', label: 'Withdrawal', defaultFee: 100 },
  deposit: { icon: ArrowUpRight, color: '#3B82F6', label: 'Deposit', defaultFee: 50 },
  transfer: { icon: RefreshCw, color: '#8B5CF6', label: 'Transfer', defaultFee: 50 },
  bills: { icon: Banknote, color: '#F59E0B', label: 'Bill Payment', defaultFee: 100 },
  airtime: { icon: Smartphone, color: '#EC4899', label: 'Airtime', defaultFee: 0 },
};

export default function NewTransactionScreen() {
  const router = useRouter();
  const { type: initialType } = useLocalSearchParams<{ type: string }>();
  const addTransaction = usePOSStore((s) => s.addTransaction);
  const agent = usePOSStore((s) => s.agent);

  const [type, setType] = useState<TransactionType>((initialType as TransactionType) || 'withdrawal');
  const [amount, setAmount] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const config = TRANSACTION_CONFIG[type];
  const fee = config.defaultFee;
  const parsedAmount = parseInt(amount) || 0;

  const floatBalance = agent?.floatBalance ?? 0;
  const cashOnHand = agent?.cashOnHand ?? 0;

  // Validation
  const canProcess = () => {
    if (parsedAmount < 100) return false;

    switch (type) {
      case 'withdrawal':
        // Need enough cash to give customer
        return cashOnHand >= parsedAmount;
      case 'deposit':
        // Need enough float to receive
        return floatBalance >= parsedAmount;
      case 'transfer':
      case 'bills':
      case 'airtime':
        // Need enough float
        return floatBalance >= parsedAmount;
      default:
        return false;
    }
  };

  const getValidationMessage = () => {
    if (parsedAmount < 100) return 'Minimum amount is ₦100';

    switch (type) {
      case 'withdrawal':
        if (cashOnHand < parsedAmount) return `Insufficient cash. Available: ${formatNaira(cashOnHand)}`;
        break;
      case 'deposit':
      case 'transfer':
      case 'bills':
      case 'airtime':
        if (floatBalance < parsedAmount) return `Insufficient float. Available: ${formatNaira(floatBalance)}`;
        break;
    }
    return null;
  };

  const handleSubmit = () => {
    if (!canProcess()) return;

    const transaction = {
      id: Math.random().toString(36).substring(2, 15),
      type,
      amount: parsedAmount,
      fee,
      customerName: customerName.trim() || undefined,
      customerPhone: customerPhone.trim() || undefined,
      reference: generateReference(),
      status: 'successful' as const,
      timestamp: new Date().toISOString(),
      note: note.trim() || undefined,
    };

    addTransaction(transaction);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowSuccess(true);

    setTimeout(() => {
      router.back();
    }, 1500);
  };

  if (showSuccess) {
    return (
      <View className="flex-1 bg-[#0A0F1C] items-center justify-center">
        <Animated.View
          entering={FadeInDown.duration(300)}
          className="items-center"
        >
          <View className="w-24 h-24 rounded-full bg-[#10B981]/20 items-center justify-center mb-4">
            <CheckCircle size={48} color="#10B981" />
          </View>
          <Text className="text-white text-2xl font-bold">Transaction Successful</Text>
          <Text className="text-[#10B981] text-lg mt-2">{formatNaira(parsedAmount)}</Text>
          <Text className="text-gray-400 mt-1">Fee earned: {formatNaira(fee)}</Text>
        </Animated.View>
      </View>
    );
  }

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
          <Text className="text-white text-xl font-bold">New Transaction</Text>
        </Animated.View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
          >
            {/* Transaction Type Selection */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-3">Transaction Type</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginHorizontal: -20, paddingHorizontal: 20, flexGrow: 0 }}
                contentContainerStyle={{ gap: 10 }}
              >
                {(Object.keys(TRANSACTION_CONFIG) as TransactionType[]).map((t) => {
                  const conf = TRANSACTION_CONFIG[t];
                  const Icon = conf.icon;
                  return (
                    <Pressable
                      key={t}
                      onPress={() => setType(t)}
                      className={cn(
                        "items-center p-3 rounded-2xl min-w-[80px]",
                        type === t ? "border-2" : "bg-[#1A1F2E]"
                      )}
                      style={type === t ? { backgroundColor: `${conf.color}20`, borderColor: conf.color } : undefined}
                    >
                      <Icon size={24} color={type === t ? conf.color : '#6B7280'} />
                      <Text
                        className={cn(
                          "text-xs mt-2 font-medium",
                          type === t ? "text-white" : "text-gray-400"
                        )}
                      >
                        {conf.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </Animated.View>

            {/* Amount Input */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2">Amount</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <Text className="text-white text-3xl font-bold">₦</Text>
                <TextInput
                  value={amount}
                  onChangeText={(v) => setAmount(v.replace(/[^0-9]/g, ''))}
                  placeholder="0"
                  placeholderTextColor="#6B7280"
                  keyboardType="numeric"
                  className="flex-1 py-5 ml-2 text-white text-3xl font-bold"
                />
              </View>
              {getValidationMessage() && parsedAmount > 0 && (
                <Text className="text-[#EF4444] text-xs mt-2">{getValidationMessage()}</Text>
              )}
            </Animated.View>

            {/* Fee Display */}
            <Animated.View
              entering={FadeInDown.delay(350).duration(500)}
              className="mb-6 bg-[#10B981]/20 border border-[#10B981]/30 rounded-xl p-3 flex-row items-center justify-between"
            >
              <Text className="text-[#10B981]">Fee you'll earn</Text>
              <Text className="text-[#10B981] font-bold">{formatNaira(fee)}</Text>
            </Animated.View>

            {/* Customer Details */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2">Customer Name (optional)</Text>
              <TextInput
                value={customerName}
                onChangeText={setCustomerName}
                placeholder="Enter customer name"
                placeholderTextColor="#6B7280"
                className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
              />
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(450).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2">Customer Phone (optional)</Text>
              <TextInput
                value={customerPhone}
                onChangeText={setCustomerPhone}
                placeholder="Enter phone number"
                placeholderTextColor="#6B7280"
                keyboardType="phone-pad"
                className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
              />
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(500).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2">Note (optional)</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Add a note..."
                placeholderTextColor="#6B7280"
                multiline
                className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
                style={{ minHeight: 80, textAlignVertical: 'top' }}
              />
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Submit Button */}
        <Animated.View
          entering={FadeInDown.delay(600).duration(500)}
          className="px-5 pb-5"
        >
          <Pressable
            onPress={handleSubmit}
            disabled={!canProcess()}
            className={cn(
              "py-4 rounded-xl items-center",
              canProcess() ? "" : "opacity-50"
            )}
            style={{ backgroundColor: config.color }}
          >
            <Text className="text-white text-lg font-semibold">
              Process {config.label}
            </Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

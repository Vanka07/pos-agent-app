import { View, Text, ScrollView, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Building2, RefreshCw, Banknote, Users, CheckCircle } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { usePOSStore, formatNaira } from '@/lib/pos-store';
import { cn } from '@/lib/cn';
import * as Haptics from 'expo-haptics';

type ReloadSource = 'bank' | 'transfer' | 'cash' | 'agent';

const RELOAD_SOURCES: { key: ReloadSource; icon: any; label: string; color: string }[] = [
  { key: 'bank', icon: Building2, label: 'Bank Deposit', color: '#3B82F6' },
  { key: 'transfer', icon: RefreshCw, label: 'Bank Transfer', color: '#8B5CF6' },
  { key: 'cash', icon: Banknote, label: 'Cash', color: '#10B981' },
  { key: 'agent', icon: Users, label: 'From Agent', color: '#F59E0B' },
];

export default function ReloadFloatScreen() {
  const router = useRouter();
  const addFloatReload = usePOSStore((s) => s.addFloatReload);
  const agent = usePOSStore((s) => s.agent);

  const [source, setSource] = useState<ReloadSource>('bank');
  const [amount, setAmount] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const parsedAmount = parseInt(amount) || 0;
  const currentFloat = agent?.floatBalance ?? 0;
  const newBalance = currentFloat + parsedAmount;

  const isValid = parsedAmount >= 1000;

  const handleSubmit = () => {
    if (!isValid) return;

    const reload = {
      id: Math.random().toString(36).substring(2, 15),
      amount: parsedAmount,
      source,
      sourceName: sourceName.trim() || undefined,
      timestamp: new Date().toISOString(),
      note: note.trim() || undefined,
    };

    addFloatReload(reload);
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
          <Text className="text-white text-2xl font-bold">Float Reloaded</Text>
          <Text className="text-[#10B981] text-lg mt-2">+{formatNaira(parsedAmount)}</Text>
          <Text className="text-gray-400 mt-1">New balance: {formatNaira(newBalance)}</Text>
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
          <Text className="text-white text-xl font-bold">Reload Float</Text>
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
            {/* Current Balance */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(500)}
              className="bg-[#1A1F2E] rounded-2xl p-4 mb-6"
            >
              <Text className="text-gray-400 text-sm">Current Float Balance</Text>
              <Text className="text-white text-2xl font-bold mt-1">{formatNaira(currentFloat)}</Text>
            </Animated.View>

            {/* Source Selection */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-3">Reload Source</Text>
              <View className="flex-row flex-wrap gap-3">
                {RELOAD_SOURCES.map((s) => {
                  const Icon = s.icon;
                  return (
                    <Pressable
                      key={s.key}
                      onPress={() => setSource(s.key)}
                      className={cn(
                        "flex-1 min-w-[45%] items-center p-4 rounded-2xl",
                        source === s.key ? "border-2" : "bg-[#1A1F2E]"
                      )}
                      style={source === s.key ? { backgroundColor: `${s.color}20`, borderColor: s.color } : undefined}
                    >
                      <Icon size={28} color={source === s.key ? s.color : '#6B7280'} />
                      <Text
                        className={cn(
                          "text-sm mt-2 font-medium text-center",
                          source === s.key ? "text-white" : "text-gray-400"
                        )}
                      >
                        {s.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Animated.View>

            {/* Amount Input */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(500)}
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
              {parsedAmount > 0 && parsedAmount < 1000 && (
                <Text className="text-[#EF4444] text-xs mt-2">Minimum reload is ₦1,000</Text>
              )}
            </Animated.View>

            {/* New Balance Preview */}
            {parsedAmount >= 1000 && (
              <Animated.View
                entering={FadeInDown.duration(300)}
                className="mb-6 bg-[#10B981]/20 border border-[#10B981]/30 rounded-xl p-4"
              >
                <Text className="text-[#10B981] text-sm">New Float Balance</Text>
                <Text className="text-[#10B981] text-2xl font-bold mt-1">{formatNaira(newBalance)}</Text>
              </Animated.View>
            )}

            {/* Source Name */}
            <Animated.View
              entering={FadeInDown.delay(500).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2">
                {source === 'bank' && 'Bank Name'}
                {source === 'transfer' && 'Sender Account'}
                {source === 'cash' && 'Cash Source'}
                {source === 'agent' && 'Agent Name'}
                {' (optional)'}
              </Text>
              <TextInput
                value={sourceName}
                onChangeText={setSourceName}
                placeholder={
                  source === 'bank' ? 'e.g., GTBank, UBA' :
                  source === 'transfer' ? 'e.g., Account number' :
                  source === 'cash' ? 'e.g., Personal funds' :
                  'e.g., Agent name'
                }
                placeholderTextColor="#6B7280"
                className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
              />
            </Animated.View>

            {/* Note */}
            <Animated.View
              entering={FadeInDown.delay(600).duration(500)}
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
          entering={FadeInDown.delay(700).duration(500)}
          className="px-5 pb-5"
        >
          <Pressable
            onPress={handleSubmit}
            disabled={!isValid}
            className={cn(
              "py-4 rounded-xl items-center bg-[#10B981]",
              !isValid && "opacity-50"
            )}
          >
            <Text className="text-white text-lg font-semibold">
              Reload {parsedAmount >= 1000 ? formatNaira(parsedAmount) : 'Float'}
            </Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

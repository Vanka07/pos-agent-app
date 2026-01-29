import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  Wallet,
  Plus,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  History,
  AlertTriangle,
  Building2,
  RefreshCw,
  Banknote,
  Users,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { usePOSStore, formatNaira, formatDate, getTimeFromTimestamp } from '@/lib/pos-store';
import { cn } from '@/lib/cn';

export default function FloatScreen() {
  const router = useRouter();
  const agent = usePOSStore((s) => s.agent);
  const floatReloads = usePOSStore((s) => s.floatReloads);

  const floatBalance = agent?.floatBalance ?? 0;
  const cashOnHand = agent?.cashOnHand ?? 0;
  const totalBalance = floatBalance + cashOnHand;

  const isLowFloat = floatBalance < 50000;
  const isCriticalFloat = floatBalance < 20000;

  // Recent reloads
  const recentReloads = floatReloads.slice(0, 10);

  // Calculate stats
  const todayReloads = floatReloads.filter((r) =>
    r.timestamp.startsWith(new Date().toISOString().split('T')[0])
  );
  const todayReloadTotal = todayReloads.reduce((sum, r) => sum + r.amount, 0);

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'bank':
        return <Building2 size={18} color="#3B82F6" />;
      case 'transfer':
        return <RefreshCw size={18} color="#8B5CF6" />;
      case 'cash':
        return <Banknote size={18} color="#10B981" />;
      case 'agent':
        return <Users size={18} color="#F59E0B" />;
      default:
        return <Wallet size={18} color="#6B7280" />;
    }
  };

  const getSourceLabel = (source: string) => {
    switch (source) {
      case 'bank':
        return 'Bank Deposit';
      case 'transfer':
        return 'Bank Transfer';
      case 'cash':
        return 'Cash';
      case 'agent':
        return 'From Agent';
      default:
        return source;
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="px-5 pt-4 pb-2 flex-row items-center justify-between"
          >
            <Text className="text-white text-2xl font-bold">Float Management</Text>
            <Pressable
              onPress={() => router.push('/reload-float')}
              className="w-12 h-12 rounded-full bg-[#10B981] items-center justify-center"
            >
              <Plus size={24} color="#fff" />
            </Pressable>
          </Animated.View>

          {/* Float Status Card */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-4"
          >
            <LinearGradient
              colors={isCriticalFloat ? ['#7F1D1D', '#450A0A'] : isLowFloat ? ['#78350F', '#451A03'] : ['#1E3A5F', '#0F2744']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 20 }}
            >
              {/* Warning Banner */}
              {(isLowFloat || isCriticalFloat) && (
                <View className="bg-white/10 rounded-xl p-3 flex-row items-center mb-4">
                  <AlertTriangle size={20} color={isCriticalFloat ? '#EF4444' : '#F59E0B'} />
                  <Text className="text-white/90 text-sm ml-2 flex-1">
                    {isCriticalFloat
                      ? 'Critical! Float very low. Reload immediately.'
                      : 'Float running low. Consider reloading soon.'}
                  </Text>
                </View>
              )}

              <View className="items-center mb-6">
                <Text className="text-white/70 text-sm">Float Balance</Text>
                <Text className="text-white text-4xl font-bold mt-2">{formatNaira(floatBalance)}</Text>
              </View>

              <View className="flex-row gap-4">
                <View className="flex-1 bg-white/10 rounded-xl p-4 items-center">
                  <Wallet size={24} color="#fff" />
                  <Text className="text-white/60 text-xs mt-2">Cash on Hand</Text>
                  <Text className="text-white text-lg font-bold mt-1">{formatNaira(cashOnHand)}</Text>
                </View>
                <View className="flex-1 bg-white/10 rounded-xl p-4 items-center">
                  <TrendingUp size={24} color="#10B981" />
                  <Text className="text-white/60 text-xs mt-2">Total Balance</Text>
                  <Text className="text-[#10B981] text-lg font-bold mt-1">{formatNaira(totalBalance)}</Text>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Today's Reloads */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-4 flex-row gap-3"
          >
            <View className="flex-1 bg-[#1A1F2E] rounded-2xl p-4">
              <ArrowUpRight size={20} color="#10B981" />
              <Text className="text-white text-xl font-bold mt-2">{todayReloads.length}</Text>
              <Text className="text-gray-400 text-xs">Reloads Today</Text>
            </View>
            <View className="flex-1 bg-[#1A1F2E] rounded-2xl p-4">
              <TrendingUp size={20} color="#3B82F6" />
              <Text className="text-white text-xl font-bold mt-2">{formatNaira(todayReloadTotal)}</Text>
              <Text className="text-gray-400 text-xs">Total Reloaded</Text>
            </View>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mx-5 mt-6"
          >
            <Text className="text-white text-lg font-semibold mb-3">Quick Actions</Text>
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => router.push('/reload-float')}
                className="flex-1 bg-[#10B981] rounded-2xl p-4 flex-row items-center justify-center"
              >
                <Plus size={20} color="#fff" />
                <Text className="text-white font-semibold ml-2">Reload Float</Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/(tabs)/reconcile')}
                className="flex-1 bg-[#1A1F2E] rounded-2xl p-4 flex-row items-center justify-center"
              >
                <History size={20} color="#fff" />
                <Text className="text-white font-semibold ml-2">Reconcile</Text>
              </Pressable>
            </View>
          </Animated.View>

          {/* Reload History */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(500)}
            className="mt-6 px-5 pb-8"
          >
            <Text className="text-white text-lg font-semibold mb-3">Reload History</Text>

            {recentReloads.length === 0 ? (
              <View className="bg-[#1A1F2E] rounded-2xl p-8 items-center">
                <History size={40} color="#6B7280" />
                <Text className="text-gray-400 mt-3">No reload history yet</Text>
                <Pressable
                  onPress={() => router.push('/reload-float')}
                  className="mt-4 bg-[#10B981] px-6 py-3 rounded-full"
                >
                  <Text className="text-white font-semibold">Add First Reload</Text>
                </Pressable>
              </View>
            ) : (
              <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
                {recentReloads.map((reload, index) => (
                  <View
                    key={reload.id}
                    className={cn(
                      "flex-row items-center p-4",
                      index !== recentReloads.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: '#3B82F620' }}
                    >
                      {getSourceIcon(reload.source)}
                    </View>
                    <View className="flex-1">
                      <Text className="text-white font-medium">
                        {getSourceLabel(reload.source)}
                      </Text>
                      <Text className="text-gray-500 text-xs mt-0.5">
                        {formatDate(reload.timestamp.split('T')[0])} • {getTimeFromTimestamp(reload.timestamp)}
                      </Text>
                    </View>
                    <Text className="text-[#10B981] font-bold">
                      +{formatNaira(reload.amount)}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

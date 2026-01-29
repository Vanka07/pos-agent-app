import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Plus,
  Phone,
  Crown,
  Share2,
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore, formatNaira, getFrequencyLabel } from '@/lib/store';
import { cn } from '@/lib/cn';

type TabType = 'overview' | 'members' | 'contributions';

export default function GroupDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const groups = useAjoStore((s) => s.groups);
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <View className="flex-1 bg-[#0A0F1C] items-center justify-center">
        <Text className="text-white text-lg">Group not found</Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-[#10B981]">Go back</Text>
        </Pressable>
      </View>
    );
  }

  const totalPoolAmount = group.contributionAmount * group.members.length;
  const paidContributions = group.contributions.filter((c) => c.status === 'paid').length;
  const pendingContributions = group.contributions.filter((c) => c.status === 'pending').length;
  const nextPayoutMember = group.members.find((m) => m.id === group.nextPayoutMemberId);

  const tabs = [
    { key: 'overview' as TabType, label: 'Overview' },
    { key: 'members' as TabType, label: 'Members' },
    { key: 'contributions' as TabType, label: 'Contributions' },
  ];

  // Get payout order (rotation schedule)
  const payoutOrder = group.members.map((member, index) => ({
    ...member,
    cycleNumber: index + 1,
    isPast: index + 1 < group.currentCycle,
    isCurrent: index + 1 === group.currentCycle,
    isFuture: index + 1 > group.currentCycle,
  }));

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      {/* Header with Gradient */}
      <LinearGradient
        colors={[group.color, `${group.color}00`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200 }}
      />

      <SafeAreaView edges={['top']} className="flex-1">
        {/* Navigation Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-2 pb-4 flex-row items-center justify-between"
        >
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-black/20 items-center justify-center"
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <Pressable className="w-10 h-10 rounded-full bg-black/20 items-center justify-center">
            <Share2 size={20} color="#fff" />
          </Pressable>
        </Animated.View>

        {/* Group Info Card */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          className="mx-5 bg-[#1A1F2E] rounded-2xl p-5"
        >
          <View className="flex-row items-center mb-4">
            <View
              className="w-16 h-16 rounded-2xl items-center justify-center mr-4"
              style={{ backgroundColor: `${group.color}30` }}
            >
              <Users size={32} color={group.color} />
            </View>
            <View className="flex-1">
              <Text className="text-white text-xl font-bold">{group.name}</Text>
              <Text className="text-gray-400 text-sm mt-1">{group.description}</Text>
            </View>
          </View>

          {/* Stats Grid */}
          <View className="flex-row flex-wrap gap-3">
            <View className="flex-1 min-w-[45%] bg-[#0A0F1C] rounded-xl p-3">
              <Text className="text-gray-500 text-xs">Pool Amount</Text>
              <Text className="text-[#10B981] text-lg font-bold">{formatNaira(totalPoolAmount)}</Text>
            </View>
            <View className="flex-1 min-w-[45%] bg-[#0A0F1C] rounded-xl p-3">
              <Text className="text-gray-500 text-xs">Contribution</Text>
              <Text className="text-white text-lg font-bold">{formatNaira(group.contributionAmount)}</Text>
            </View>
            <View className="flex-1 min-w-[45%] bg-[#0A0F1C] rounded-xl p-3">
              <Text className="text-gray-500 text-xs">Frequency</Text>
              <Text className="text-white text-lg font-bold">{getFrequencyLabel(group.frequency)}</Text>
            </View>
            <View className="flex-1 min-w-[45%] bg-[#0A0F1C] rounded-xl p-3">
              <Text className="text-gray-500 text-xs">Cycle</Text>
              <Text className="text-white text-lg font-bold">{group.currentCycle}/{group.totalCycles}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Next Payout Banner */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(500)}
          className="mx-5 mt-4"
        >
          <View className="bg-[#F59E0B]/20 border border-[#F59E0B]/30 rounded-xl p-4 flex-row items-center">
            <View className="w-12 h-12 rounded-full bg-[#F59E0B]/30 items-center justify-center mr-3">
              <Calendar size={24} color="#F59E0B" />
            </View>
            <View className="flex-1">
              <Text className="text-[#F59E0B] text-xs font-medium">Next Payout</Text>
              <Text className="text-white font-semibold">{nextPayoutMember?.name || 'TBD'}</Text>
              <Text className="text-gray-400 text-xs">{group.nextPayoutDate}</Text>
            </View>
            <Text className="text-[#F59E0B] text-lg font-bold">{formatNaira(totalPoolAmount)}</Text>
          </View>
        </Animated.View>

        {/* Tab Navigation */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(500)}
          className="flex-row mx-5 mt-5 bg-[#1A1F2E] rounded-xl p-1"
        >
          {tabs.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              className={cn(
                "flex-1 py-3 rounded-lg",
                activeTab === tab.key && "bg-[#10B981]"
              )}
            >
              <Text
                className={cn(
                  "text-center text-sm font-medium",
                  activeTab === tab.key ? "text-white" : "text-gray-400"
                )}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </Animated.View>

        {/* Tab Content */}
        <ScrollView
          className="flex-1 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        >
          {activeTab === 'overview' && (
            <Animated.View entering={FadeInUp.delay(100).duration(400)}>
              {/* Payout Schedule */}
              <Text className="text-white text-lg font-semibold mb-3">Payout Schedule</Text>
              <View className="bg-[#1A1F2E] rounded-xl overflow-hidden">
                {payoutOrder.map((member, index) => (
                  <View
                    key={member.id}
                    className={cn(
                      "flex-row items-center p-4",
                      index !== payoutOrder.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <View className="w-8 h-8 rounded-full bg-white/10 items-center justify-center mr-3">
                      <Text className="text-white font-semibold">{member.cycleNumber}</Text>
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center">
                        <Text className="text-white font-medium">{member.name}</Text>
                        {member.isAdmin && (
                          <Crown size={14} color="#F59E0B" className="ml-2" />
                        )}
                      </View>
                      {member.isCurrent && (
                        <Text className="text-[#10B981] text-xs">Current cycle</Text>
                      )}
                    </View>
                    {member.isPast && (
                      <View className="bg-[#10B981]/20 px-3 py-1 rounded-full">
                        <Text className="text-[#10B981] text-xs">Received</Text>
                      </View>
                    )}
                    {member.isCurrent && (
                      <View className="bg-[#F59E0B]/20 px-3 py-1 rounded-full">
                        <Text className="text-[#F59E0B] text-xs">Next</Text>
                      </View>
                    )}
                    {member.isFuture && (
                      <View className="bg-white/10 px-3 py-1 rounded-full">
                        <Text className="text-gray-400 text-xs">Pending</Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </Animated.View>
          )}

          {activeTab === 'members' && (
            <Animated.View entering={FadeInUp.delay(100).duration(400)}>
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-white text-lg font-semibold">{group.members.length} Members</Text>
                <Pressable className="flex-row items-center bg-[#10B981] px-4 py-2 rounded-full">
                  <Plus size={16} color="#fff" />
                  <Text className="text-white font-medium ml-1">Invite</Text>
                </Pressable>
              </View>
              <View className="bg-[#1A1F2E] rounded-xl overflow-hidden">
                {group.members.map((member, index) => (
                  <Pressable
                    key={member.id}
                    className={cn(
                      "flex-row items-center p-4",
                      index !== group.members.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: `${group.color}30` }}
                    >
                      <Text style={{ color: group.color }} className="text-lg font-bold">
                        {member.name.charAt(0)}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center">
                        <Text className="text-white font-medium">{member.name}</Text>
                        {member.isAdmin && (
                          <View className="ml-2 bg-[#F59E0B]/20 px-2 py-0.5 rounded-full">
                            <Text className="text-[#F59E0B] text-xs">Admin</Text>
                          </View>
                        )}
                      </View>
                      <Text className="text-gray-400 text-sm">{member.phone}</Text>
                    </View>
                    <Pressable className="w-10 h-10 rounded-full bg-[#10B981]/20 items-center justify-center">
                      <Phone size={18} color="#10B981" />
                    </Pressable>
                  </Pressable>
                ))}
              </View>
            </Animated.View>
          )}

          {activeTab === 'contributions' && (
            <Animated.View entering={FadeInUp.delay(100).duration(400)}>
              {/* Contribution Stats */}
              <View className="flex-row gap-3 mb-4">
                <View className="flex-1 bg-[#10B981]/20 rounded-xl p-4">
                  <CheckCircle size={20} color="#10B981" />
                  <Text className="text-[#10B981] text-2xl font-bold mt-2">{paidContributions}</Text>
                  <Text className="text-gray-400 text-xs">Paid</Text>
                </View>
                <View className="flex-1 bg-[#F59E0B]/20 rounded-xl p-4">
                  <Clock size={20} color="#F59E0B" />
                  <Text className="text-[#F59E0B] text-2xl font-bold mt-2">{pendingContributions}</Text>
                  <Text className="text-gray-400 text-xs">Pending</Text>
                </View>
              </View>

              <Text className="text-white text-lg font-semibold mb-3">Cycle {group.currentCycle} Contributions</Text>
              <View className="bg-[#1A1F2E] rounded-xl overflow-hidden">
                {group.members.map((member, index) => {
                  const contribution = group.contributions.find(
                    (c) => c.memberId === member.id && c.cycleNumber === group.currentCycle
                  );
                  const status = contribution?.status || 'pending';

                  return (
                    <View
                      key={member.id}
                      className={cn(
                        "flex-row items-center p-4",
                        index !== group.members.length - 1 && "border-b border-white/5"
                      )}
                    >
                      <View
                        className="w-10 h-10 rounded-full items-center justify-center mr-3"
                        style={{ backgroundColor: `${group.color}30` }}
                      >
                        <Text style={{ color: group.color }} className="font-bold">
                          {member.name.charAt(0)}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-white font-medium">{member.name}</Text>
                        <Text className="text-gray-400 text-xs">
                          {contribution?.date || 'Not yet paid'}
                        </Text>
                      </View>
                      {status === 'paid' && (
                        <View className="flex-row items-center">
                          <CheckCircle size={16} color="#10B981" />
                          <Text className="text-[#10B981] font-medium ml-2">
                            {formatNaira(group.contributionAmount)}
                          </Text>
                        </View>
                      )}
                      {status === 'pending' && (
                        <View className="flex-row items-center">
                          <Clock size={16} color="#F59E0B" />
                          <Text className="text-[#F59E0B] font-medium ml-2">Pending</Text>
                        </View>
                      )}
                      {status === 'late' && (
                        <View className="flex-row items-center">
                          <AlertCircle size={16} color="#EF4444" />
                          <Text className="text-[#EF4444] font-medium ml-2">Late</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            </Animated.View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

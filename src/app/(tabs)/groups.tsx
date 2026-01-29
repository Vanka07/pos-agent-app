import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Plus, Users, Calendar, ChevronRight, Filter } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore, formatNaira, getFrequencyLabel } from '@/lib/store';
import { cn } from '@/lib/cn';

type FilterType = 'all' | 'weekly' | 'biweekly' | 'monthly';

export default function GroupsScreen() {
  const router = useRouter();
  const groups = useAjoStore((s) => s.groups);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'weekly', label: 'Weekly' },
    { key: 'biweekly', label: 'Bi-weekly' },
    { key: 'monthly', label: 'Monthly' },
  ];

  const filteredGroups = groups.filter((group) => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || group.frequency === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const getTotalPoolAmount = (group: typeof groups[0]) => {
    return group.contributionAmount * group.members.length;
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-4 pb-2 flex-row items-center justify-between"
        >
          <Text className="text-white text-2xl font-bold">My Groups</Text>
          <Pressable
            onPress={() => router.push('/create-group')}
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
              placeholder="Search groups..."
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
                  activeFilter === filter.key
                    ? "bg-[#10B981]"
                    : "bg-[#1A1F2E]"
                )}
              >
                <Text
                  className={cn(
                    "text-sm font-medium",
                    activeFilter === filter.key
                      ? "text-white"
                      : "text-gray-400"
                  )}
                >
                  {filter.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Groups List */}
        <ScrollView
          className="flex-1 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        >
          {filteredGroups.length === 0 ? (
            <View className="flex-1 items-center justify-center py-20">
              <View className="w-20 h-20 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
                <Users size={32} color="#6B7280" />
              </View>
              <Text className="text-gray-400 text-base">No groups found</Text>
              <Pressable
                onPress={() => router.push('/create-group')}
                className="mt-4 bg-[#10B981] px-6 py-3 rounded-full"
              >
                <Text className="text-white font-semibold">Create Group</Text>
              </Pressable>
            </View>
          ) : (
            filteredGroups.map((group, index) => (
              <Animated.View
                key={group.id}
                entering={FadeInUp.delay(400 + index * 100).duration(400)}
              >
                <Pressable
                  onPress={() => router.push(`/group/${group.id}`)}
                  className="bg-[#1A1F2E] rounded-2xl p-4 mb-3"
                >
                  <View className="flex-row items-start justify-between mb-3">
                    <View className="flex-row items-center flex-1">
                      <View
                        className="w-14 h-14 rounded-2xl items-center justify-center mr-3"
                        style={{ backgroundColor: `${group.color}20` }}
                      >
                        <Users size={28} color={group.color} />
                      </View>
                      <View className="flex-1">
                        <Text className="text-white text-lg font-semibold">{group.name}</Text>
                        <Text className="text-gray-400 text-sm mt-0.5">
                          {group.members.length} members
                        </Text>
                      </View>
                    </View>
                    <ChevronRight size={20} color="#6B7280" />
                  </View>

                  {/* Progress Bar */}
                  <View className="mb-3">
                    <View className="flex-row justify-between mb-2">
                      <Text className="text-gray-400 text-xs">Progress</Text>
                      <Text className="text-gray-400 text-xs">
                        Cycle {group.currentCycle} of {group.totalCycles}
                      </Text>
                    </View>
                    <View className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <View
                        className="h-full rounded-full"
                        style={{
                          width: `${(group.currentCycle / group.totalCycles) * 100}%`,
                          backgroundColor: group.color,
                        }}
                      />
                    </View>
                  </View>

                  {/* Stats Row */}
                  <View className="flex-row items-center justify-between pt-3 border-t border-white/5">
                    <View>
                      <Text className="text-gray-500 text-xs">Contribution</Text>
                      <Text className="text-white font-semibold">{formatNaira(group.contributionAmount)}</Text>
                    </View>
                    <View className="items-center">
                      <Text className="text-gray-500 text-xs">Pool Amount</Text>
                      <Text className="text-[#10B981] font-semibold">{formatNaira(getTotalPoolAmount(group))}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-gray-500 text-xs">Frequency</Text>
                      <Text className="text-white font-semibold">{getFrequencyLabel(group.frequency)}</Text>
                    </View>
                  </View>

                  {/* Next Payout Info */}
                  <View className="flex-row items-center mt-3 pt-3 border-t border-white/5">
                    <Calendar size={14} color="#F59E0B" />
                    <Text className="text-gray-400 text-xs ml-2">
                      Next payout: <Text className="text-[#F59E0B]">{group.nextPayoutDate}</Text>
                    </Text>
                    <Text className="text-gray-400 text-xs ml-auto">
                      → {group.members.find((m) => m.id === group.nextPayoutMemberId)?.name.split(' ')[0] || 'TBD'}
                    </Text>
                  </View>
                </Pressable>
              </Animated.View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

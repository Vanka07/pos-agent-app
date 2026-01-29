import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowUpRight, ArrowDownLeft, Users, TrendingUp, Filter } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore, formatNaira, type Activity } from '@/lib/store';
import { cn } from '@/lib/cn';

type FilterType = 'all' | 'contribution' | 'payout' | 'join' | 'create';

export default function ActivityScreen() {
  const router = useRouter();
  const activities = useAjoStore((s) => s.activities);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'contribution', label: 'Contributions' },
    { key: 'payout', label: 'Payouts' },
    { key: 'join', label: 'Joins' },
  ];

  const filteredActivities = activities.filter((activity) => {
    return activeFilter === 'all' || activity.type === activeFilter;
  });

  // Group activities by date
  const groupedActivities = filteredActivities.reduce((acc, activity) => {
    const date = activity.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(activity);
    return acc;
  }, {} as Record<string, Activity[]>);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return 'Today';
    } else if (dateStr === yesterday.toISOString().split('T')[0]) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-NG', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      });
    }
  };

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'contribution':
        return <ArrowUpRight size={18} color="#10B981" />;
      case 'payout':
        return <ArrowDownLeft size={18} color="#F59E0B" />;
      case 'join':
        return <Users size={18} color="#3B82F6" />;
      case 'create':
        return <TrendingUp size={18} color="#8B5CF6" />;
    }
  };

  const getActivityBgColor = (type: Activity['type']) => {
    switch (type) {
      case 'contribution':
        return 'bg-[#10B981]/20';
      case 'payout':
        return 'bg-[#F59E0B]/20';
      case 'join':
        return 'bg-[#3B82F6]/20';
      case 'create':
        return 'bg-[#8B5CF6]/20';
    }
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-4 pb-2"
        >
          <Text className="text-white text-2xl font-bold">Activity</Text>
          <Text className="text-gray-400 text-sm mt-1">
            Your transaction history
          </Text>
        </Animated.View>

        {/* Filter Pills */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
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

        {/* Activity List */}
        <ScrollView
          className="flex-1 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        >
          {filteredActivities.length === 0 ? (
            <View className="flex-1 items-center justify-center py-20">
              <View className="w-20 h-20 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
                <TrendingUp size={32} color="#6B7280" />
              </View>
              <Text className="text-gray-400 text-base">No activity yet</Text>
              <Text className="text-gray-500 text-sm mt-1">
                Your transactions will appear here
              </Text>
            </View>
          ) : (
            Object.entries(groupedActivities).map(([date, dayActivities], groupIndex) => (
              <Animated.View
                key={date}
                entering={FadeInUp.delay(300 + groupIndex * 100).duration(400)}
              >
                <Text className="text-gray-400 text-sm font-medium mb-3 mt-4 first:mt-0">
                  {formatDate(date)}
                </Text>
                <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
                  {dayActivities.map((activity, index) => (
                    <Pressable
                      key={activity.id}
                      onPress={() => router.push(`/group/${activity.groupId}`)}
                      className={cn(
                        "flex-row items-center p-4",
                        index !== dayActivities.length - 1 && "border-b border-white/5"
                      )}
                    >
                      <View
                        className={cn(
                          "w-10 h-10 rounded-full items-center justify-center mr-3",
                          getActivityBgColor(activity.type)
                        )}
                      >
                        {getActivityIcon(activity.type)}
                      </View>
                      <View className="flex-1">
                        <Text className="text-white text-sm font-medium">
                          {activity.description}
                        </Text>
                        <Text className="text-gray-500 text-xs mt-1">
                          {activity.groupName}
                        </Text>
                      </View>
                      {activity.amount && (
                        <Text
                          className={cn(
                            "font-semibold",
                            activity.type === 'payout'
                              ? "text-[#10B981]"
                              : "text-white"
                          )}
                        >
                          {activity.type === 'payout' ? '+' : '-'}
                          {formatNaira(activity.amount)}
                        </Text>
                      )}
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

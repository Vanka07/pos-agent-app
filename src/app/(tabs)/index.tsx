import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Users, TrendingUp, ArrowUpRight, ArrowDownLeft, ChevronRight, Bell } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useAjoStore, formatNaira, getFrequencyLabel } from '@/lib/store';
import { cn } from '@/lib/cn';

export default function HomeScreen() {
  const router = useRouter();
  const userName = useAjoStore((s) => s.user?.name ?? 'User');
  const totalSaved = useAjoStore((s) => s.user?.totalSaved ?? 0);
  const totalReceived = useAjoStore((s) => s.user?.totalReceived ?? 0);
  const groups = useAjoStore((s) => s.groups);
  const activities = useAjoStore((s) => s.activities);

  const firstName = userName.split(' ')[0];
  const activeGroups = groups.length;
  const upcomingPayouts = groups.filter(
    (g) => g.nextPayoutMemberId === 'u1' || g.members.find((m) => m.isAdmin)?.id === g.nextPayoutMemberId
  ).length;

  const recentActivities = activities.slice(0, 3);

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
              <Text className="text-gray-400 text-base">Welcome back,</Text>
              <Text className="text-white text-2xl font-bold">{firstName}</Text>
            </View>
            <Pressable className="w-12 h-12 rounded-full bg-white/10 items-center justify-center">
              <Bell size={22} color="#fff" />
              <View className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#10B981]" />
            </Pressable>
          </Animated.View>

          {/* Main Balance Card */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-4"
          >
            <LinearGradient
              colors={['#10B981', '#059669']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 24 }}
            >
              <Text className="text-white/80 text-sm mb-1">Total Savings</Text>
              <Text className="text-white text-4xl font-bold">{formatNaira(totalSaved)}</Text>

              <View className="flex-row mt-6 gap-4">
                <View className="flex-1 bg-white/20 rounded-xl p-3">
                  <View className="flex-row items-center gap-2">
                    <View className="w-8 h-8 rounded-full bg-white/20 items-center justify-center">
                      <ArrowUpRight size={16} color="#fff" />
                    </View>
                    <Text className="text-white/70 text-xs">Contributed</Text>
                  </View>
                  <Text className="text-white text-lg font-semibold mt-2">{formatNaira(totalSaved)}</Text>
                </View>
                <View className="flex-1 bg-white/20 rounded-xl p-3">
                  <View className="flex-row items-center gap-2">
                    <View className="w-8 h-8 rounded-full bg-white/20 items-center justify-center">
                      <ArrowDownLeft size={16} color="#fff" />
                    </View>
                    <Text className="text-white/70 text-xs">Received</Text>
                  </View>
                  <Text className="text-white text-lg font-semibold mt-2">{formatNaira(totalReceived)}</Text>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Quick Stats */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="flex-row mx-5 mt-5 gap-3"
          >
            <View className="flex-1 bg-[#1A1F2E] rounded-2xl p-4">
              <View className="w-10 h-10 rounded-full bg-[#F59E0B]/20 items-center justify-center mb-3">
                <Users size={20} color="#F59E0B" />
              </View>
              <Text className="text-gray-400 text-sm">Active Groups</Text>
              <Text className="text-white text-2xl font-bold">{activeGroups}</Text>
            </View>
            <View className="flex-1 bg-[#1A1F2E] rounded-2xl p-4">
              <View className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 items-center justify-center mb-3">
                <TrendingUp size={20} color="#8B5CF6" />
              </View>
              <Text className="text-gray-400 text-sm">Your Payouts</Text>
              <Text className="text-white text-2xl font-bold">{upcomingPayouts}</Text>
            </View>
          </Animated.View>

          {/* My Groups Section */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mt-6"
          >
            <View className="flex-row items-center justify-between px-5 mb-4">
              <Text className="text-white text-lg font-semibold">My Groups</Text>
              <Pressable
                onPress={() => router.push('/(tabs)/groups')}
                className="flex-row items-center"
              >
                <Text className="text-[#10B981] text-sm mr-1">See All</Text>
                <ChevronRight size={16} color="#10B981" />
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
              style={{ flexGrow: 0 }}
            >
              {groups.slice(0, 3).map((group, index) => (
                <Animated.View
                  key={group.id}
                  entering={FadeInRight.delay(500 + index * 100).duration(400)}
                >
                  <Pressable
                    onPress={() => router.push(`/group/${group.id}`)}
                    className="w-64 bg-[#1A1F2E] rounded-2xl p-4"
                  >
                    <View className="flex-row items-center justify-between mb-3">
                      <View
                        className="w-12 h-12 rounded-full items-center justify-center"
                        style={{ backgroundColor: `${group.color}20` }}
                      >
                        <Users size={24} color={group.color} />
                      </View>
                      <View className="px-3 py-1 rounded-full" style={{ backgroundColor: `${group.color}20` }}>
                        <Text style={{ color: group.color }} className="text-xs font-medium">
                          {getFrequencyLabel(group.frequency)}
                        </Text>
                      </View>
                    </View>
                    <Text className="text-white text-base font-semibold mb-1">{group.name}</Text>
                    <Text className="text-gray-400 text-sm mb-3">{group.members.length} members</Text>

                    <View className="flex-row items-center justify-between pt-3 border-t border-white/10">
                      <View>
                        <Text className="text-gray-500 text-xs">Contribution</Text>
                        <Text className="text-white font-semibold">{formatNaira(group.contributionAmount)}</Text>
                      </View>
                      <View className="items-end">
                        <Text className="text-gray-500 text-xs">Cycle</Text>
                        <Text className="text-white font-semibold">{group.currentCycle}/{group.totalCycles}</Text>
                      </View>
                    </View>
                  </Pressable>
                </Animated.View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Recent Activity */}
          <Animated.View
            entering={FadeInDown.delay(600).duration(500)}
            className="mt-6 px-5 pb-8"
          >
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-white text-lg font-semibold">Recent Activity</Text>
              <Pressable
                onPress={() => router.push('/(tabs)/activity')}
                className="flex-row items-center"
              >
                <Text className="text-[#10B981] text-sm mr-1">See All</Text>
                <ChevronRight size={16} color="#10B981" />
              </Pressable>
            </View>

            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              {recentActivities.map((activity, index) => (
                <View
                  key={activity.id}
                  className={cn(
                    "flex-row items-center p-4",
                    index !== recentActivities.length - 1 && "border-b border-white/5"
                  )}
                >
                  <View
                    className={cn(
                      "w-10 h-10 rounded-full items-center justify-center mr-3",
                      activity.type === 'contribution' && "bg-[#10B981]/20",
                      activity.type === 'payout' && "bg-[#F59E0B]/20",
                      activity.type === 'join' && "bg-[#3B82F6]/20",
                      activity.type === 'create' && "bg-[#8B5CF6]/20"
                    )}
                  >
                    {activity.type === 'contribution' && <ArrowUpRight size={18} color="#10B981" />}
                    {activity.type === 'payout' && <ArrowDownLeft size={18} color="#F59E0B" />}
                    {activity.type === 'join' && <Users size={18} color="#3B82F6" />}
                    {activity.type === 'create' && <TrendingUp size={18} color="#8B5CF6" />}
                  </View>
                  <View className="flex-1">
                    <Text className="text-white text-sm font-medium">{activity.description}</Text>
                    <Text className="text-gray-500 text-xs mt-1">{activity.groupName}</Text>
                  </View>
                  {activity.amount && (
                    <Text
                      className={cn(
                        "font-semibold",
                        activity.type === 'payout' ? "text-[#10B981]" : "text-white"
                      )}
                    >
                      {activity.type === 'payout' ? '+' : ''}{formatNaira(activity.amount)}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

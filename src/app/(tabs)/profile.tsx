import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  ChevronRight,
  Bell,
  Shield,
  HelpCircle,
  FileText,
  LogOut,
  Moon,
  Smartphone,
  CreditCard,
  Settings,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore, formatNaira } from '@/lib/store';
import { cn } from '@/lib/cn';

export default function ProfileScreen() {
  const user = useAjoStore((s) => s.user);
  const groups = useAjoStore((s) => s.groups);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const totalGroups = groups.length;
  const totalMembers = groups.reduce((sum, g) => sum + g.members.length, 0);

  const settingsOptions = [
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Get reminded about payments',
      type: 'toggle' as const,
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      icon: Moon,
      label: 'Dark Mode',
      description: 'App theme settings',
      type: 'toggle' as const,
      value: darkMode,
      onToggle: setDarkMode,
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      description: 'Manage your bank accounts',
      type: 'link' as const,
    },
    {
      icon: Shield,
      label: 'Security',
      description: 'PIN, biometrics, and more',
      type: 'link' as const,
    },
  ];

  const supportOptions = [
    {
      icon: HelpCircle,
      label: 'Help Center',
      description: 'FAQs and support',
    },
    {
      icon: FileText,
      label: 'Terms of Service',
      description: 'Our terms and conditions',
    },
  ];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="px-5 pt-4 pb-2"
          >
            <Text className="text-white text-2xl font-bold">Profile</Text>
          </Animated.View>

          {/* Profile Card */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-4"
          >
            <LinearGradient
              colors={['#1A1F2E', '#252B3D']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 20 }}
            >
              <View className="flex-row items-center">
                <View className="w-20 h-20 rounded-full bg-[#10B981]/30 items-center justify-center mr-4">
                  <Text className="text-[#10B981] text-3xl font-bold">
                    {user?.name?.charAt(0) ?? 'U'}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-white text-xl font-bold">{user?.name ?? 'User'}</Text>
                  <Text className="text-gray-400 text-sm mt-1">{user?.phone ?? ''}</Text>
                  <View className="flex-row items-center mt-2">
                    <View className="bg-[#10B981]/20 px-3 py-1 rounded-full">
                      <Text className="text-[#10B981] text-xs font-medium">Verified</Text>
                    </View>
                  </View>
                </View>
                <Pressable className="w-10 h-10 rounded-full bg-white/10 items-center justify-center">
                  <Settings size={20} color="#fff" />
                </Pressable>
              </View>

              {/* Stats */}
              <View className="flex-row mt-6 pt-6 border-t border-white/10">
                <View className="flex-1 items-center">
                  <Text className="text-white text-2xl font-bold">{totalGroups}</Text>
                  <Text className="text-gray-400 text-xs mt-1">Groups</Text>
                </View>
                <View className="w-px bg-white/10" />
                <View className="flex-1 items-center">
                  <Text className="text-white text-2xl font-bold">{formatNaira(user?.totalSaved ?? 0)}</Text>
                  <Text className="text-gray-400 text-xs mt-1">Saved</Text>
                </View>
                <View className="w-px bg-white/10" />
                <View className="flex-1 items-center">
                  <Text className="text-white text-2xl font-bold">{formatNaira(user?.totalReceived ?? 0)}</Text>
                  <Text className="text-gray-400 text-xs mt-1">Received</Text>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Settings Section */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-6"
          >
            <Text className="text-gray-400 text-sm font-medium mb-3">Settings</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              {settingsOptions.map((option, index) => (
                <Pressable
                  key={option.label}
                  className={cn(
                    "flex-row items-center p-4",
                    index !== settingsOptions.length - 1 && "border-b border-white/5"
                  )}
                >
                  <View className="w-10 h-10 rounded-full bg-[#10B981]/20 items-center justify-center mr-3">
                    <option.icon size={20} color="#10B981" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">{option.label}</Text>
                    <Text className="text-gray-500 text-xs mt-0.5">{option.description}</Text>
                  </View>
                  {option.type === 'toggle' ? (
                    <Switch
                      value={option.value}
                      onValueChange={option.onToggle}
                      trackColor={{ false: '#374151', true: '#10B98150' }}
                      thumbColor={option.value ? '#10B981' : '#9CA3AF'}
                    />
                  ) : (
                    <ChevronRight size={20} color="#6B7280" />
                  )}
                </Pressable>
              ))}
            </View>
          </Animated.View>

          {/* Support Section */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            className="mx-5 mt-6"
          >
            <Text className="text-gray-400 text-sm font-medium mb-3">Support</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              {supportOptions.map((option, index) => (
                <Pressable
                  key={option.label}
                  className={cn(
                    "flex-row items-center p-4",
                    index !== supportOptions.length - 1 && "border-b border-white/5"
                  )}
                >
                  <View className="w-10 h-10 rounded-full bg-[#3B82F6]/20 items-center justify-center mr-3">
                    <option.icon size={20} color="#3B82F6" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">{option.label}</Text>
                    <Text className="text-gray-500 text-xs mt-0.5">{option.description}</Text>
                  </View>
                  <ChevronRight size={20} color="#6B7280" />
                </Pressable>
              ))}
            </View>
          </Animated.View>

          {/* Logout */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(500)}
            className="mx-5 mt-6 mb-8"
          >
            <Pressable className="flex-row items-center justify-center p-4 bg-[#EF4444]/10 rounded-2xl">
              <LogOut size={20} color="#EF4444" />
              <Text className="text-[#EF4444] font-semibold ml-2">Log Out</Text>
            </Pressable>
          </Animated.View>

          {/* App Version */}
          <Animated.View
            entering={FadeInDown.delay(600).duration(500)}
            className="items-center pb-8"
          >
            <Text className="text-gray-600 text-xs">Ajo by Vibecode</Text>
            <Text className="text-gray-700 text-xs mt-1">Version 1.0.0</Text>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

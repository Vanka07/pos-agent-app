import { View, Text, ScrollView, Pressable, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  User,
  Building2,
  Phone,
  MapPin,
  CreditCard,
  Building,
  Target,
  ChevronRight,
  LogOut,
  HelpCircle,
  Info,
  Edit3,
  Check,
  X,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { usePOSStore, formatNaira } from '@/lib/pos-store';
import { cn } from '@/lib/cn';
import * as Haptics from 'expo-haptics';

export default function SettingsScreen() {
  const router = useRouter();
  const agent = usePOSStore((s) => s.agent);
  const updateAgent = usePOSStore((s) => s.updateAgent);
  const resetStore = usePOSStore((s) => s.resetStore);

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(agent?.name ?? '');
  const [editedBusinessName, setEditedBusinessName] = useState(agent?.businessName ?? '');
  const [editedPhone, setEditedPhone] = useState(agent?.phone ?? '');
  const [editedLocation, setEditedLocation] = useState(agent?.location ?? '');
  const [editedDailyTarget, setEditedDailyTarget] = useState(String(agent?.dailyTarget ?? 50000));

  const handleSave = () => {
    if (!editedName.trim() || !editedPhone.trim() || !editedLocation.trim()) {
      return;
    }

    updateAgent({
      name: editedName.trim(),
      businessName: editedBusinessName.trim(),
      phone: editedPhone.trim(),
      location: editedLocation.trim(),
      dailyTarget: parseInt(editedDailyTarget) || 50000,
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(agent?.name ?? '');
    setEditedBusinessName(agent?.businessName ?? '');
    setEditedPhone(agent?.phone ?? '');
    setEditedLocation(agent?.location ?? '');
    setEditedDailyTarget(String(agent?.dailyTarget ?? 50000));
    setIsEditing(false);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset App Data',
      'This will delete all your transactions, float records, and profile. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetStore();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            router.replace('/onboarding');
          },
        },
      ]
    );
  };

  const profileItems = [
    { icon: User, label: 'Name', value: agent?.name, editable: true, key: 'name' },
    { icon: Building2, label: 'Business Name', value: agent?.businessName, editable: true, key: 'businessName' },
    { icon: Phone, label: 'Phone', value: agent?.phone, editable: true, key: 'phone' },
    { icon: MapPin, label: 'Location', value: agent?.location, editable: true, key: 'location' },
    { icon: CreditCard, label: 'Terminal ID', value: agent?.terminalId ?? 'Not set', editable: false },
    { icon: Building, label: 'Bank Partner', value: agent?.bankPartner ?? 'Not set', editable: false },
    { icon: Target, label: 'Daily Target', value: formatNaira(agent?.dailyTarget ?? 50000), editable: true, key: 'dailyTarget' },
  ];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 py-4">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <Text className="text-white text-lg font-semibold">Settings</Text>
          {isEditing ? (
            <View className="flex-row gap-2">
              <Pressable
                onPress={handleCancel}
                className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
              >
                <X size={20} color="#EF4444" />
              </Pressable>
              <Pressable
                onPress={handleSave}
                className="w-10 h-10 rounded-full bg-[#10B981] items-center justify-center"
              >
                <Check size={20} color="#fff" />
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={() => setIsEditing(true)}
              className="w-10 h-10 rounded-full bg-white/10 items-center justify-center"
            >
              <Edit3 size={18} color="#fff" />
            </Pressable>
          )}
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="mx-5 mt-2"
          >
            <Text className="text-gray-400 text-sm mb-3 uppercase tracking-wide">Profile</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              {profileItems.map((item, index) => (
                <View
                  key={item.label}
                  className={cn(
                    "flex-row items-center p-4",
                    index !== profileItems.length - 1 && "border-b border-white/5"
                  )}
                >
                  <View className="w-10 h-10 rounded-full bg-white/10 items-center justify-center mr-3">
                    <item.icon size={18} color="#9CA3AF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-400 text-xs">{item.label}</Text>
                    {isEditing && item.editable ? (
                      <TextInput
                        value={
                          item.key === 'name' ? editedName :
                          item.key === 'businessName' ? editedBusinessName :
                          item.key === 'phone' ? editedPhone :
                          item.key === 'location' ? editedLocation :
                          item.key === 'dailyTarget' ? editedDailyTarget : ''
                        }
                        onChangeText={(text) => {
                          if (item.key === 'name') setEditedName(text);
                          else if (item.key === 'businessName') setEditedBusinessName(text);
                          else if (item.key === 'phone') setEditedPhone(text);
                          else if (item.key === 'location') setEditedLocation(text);
                          else if (item.key === 'dailyTarget') setEditedDailyTarget(text.replace(/[^0-9]/g, ''));
                        }}
                        placeholder={item.label}
                        placeholderTextColor="#6B7280"
                        keyboardType={item.key === 'phone' || item.key === 'dailyTarget' ? 'numeric' : 'default'}
                        className="text-white font-medium mt-1 py-1 border-b border-[#3B82F6]"
                      />
                    ) : (
                      <Text className="text-white font-medium mt-1">{item.value}</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* App Section */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-6"
          >
            <Text className="text-gray-400 text-sm mb-3 uppercase tracking-wide">App</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              <Pressable
                onPress={() => router.push('/help')}
                className="flex-row items-center p-4 border-b border-white/5"
              >
                <View className="w-10 h-10 rounded-full bg-[#3B82F6]/20 items-center justify-center mr-3">
                  <HelpCircle size={18} color="#3B82F6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-medium">Help & Support</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">Get help using POSBook</Text>
                </View>
                <ChevronRight size={18} color="#6B7280" />
              </Pressable>

              <Pressable
                onPress={() => router.push('/about')}
                className="flex-row items-center p-4"
              >
                <View className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 items-center justify-center mr-3">
                  <Info size={18} color="#8B5CF6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-medium">About POSBook</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">Version 1.0.0</Text>
                </View>
                <ChevronRight size={18} color="#6B7280" />
              </Pressable>
            </View>
          </Animated.View>

          {/* Danger Zone */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-6 mb-8"
          >
            <Text className="text-gray-400 text-sm mb-3 uppercase tracking-wide">Danger Zone</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              <Pressable
                onPress={handleReset}
                className="flex-row items-center p-4"
              >
                <View className="w-10 h-10 rounded-full bg-[#EF4444]/20 items-center justify-center mr-3">
                  <LogOut size={18} color="#EF4444" />
                </View>
                <View className="flex-1">
                  <Text className="text-[#EF4444] font-medium">Reset App Data</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">Delete all data and start fresh</Text>
                </View>
              </Pressable>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

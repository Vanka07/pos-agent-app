import { View, Text, Pressable, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Phone, MapPin, Building2, Wallet, ArrowRight } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { usePOSStore } from '@/lib/pos-store';
import * as Haptics from 'expo-haptics';

export default function SetupProfileScreen() {
  const router = useRouter();
  const completeOnboarding = usePOSStore((s) => s.completeOnboarding);

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [initialFloat, setInitialFloat] = useState('');

  const isValid =
    name.trim().length >= 2 &&
    phone.trim().length >= 10 &&
    location.trim().length >= 3;

  const handleContinue = () => {
    if (!isValid) return;

    const userId = Math.random().toString(36).substring(2, 15);
    const floatAmount = parseInt(initialFloat) || 0;

    completeOnboarding({
      id: userId,
      name: name.trim(),
      businessName: businessName.trim() || name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      floatBalance: floatAmount,
      cashOnHand: 0,
      dailyTarget: 50000,
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <LinearGradient
        colors={['#3B82F630', '#0A0F1C']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 300 }}
      />

      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          {/* Header */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="px-6 pt-8"
          >
            <Text className="text-white text-3xl font-bold">Set Up Your Profile</Text>
            <Text className="text-gray-400 text-base mt-2">
              Tell us about you and your POS business
            </Text>
          </Animated.View>

          <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Name Input */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(500)}
              className="mb-5"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Your Name *</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#3B82F6]/20 items-center justify-center mr-3">
                  <User size={20} color="#3B82F6" />
                </View>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your full name"
                  placeholderTextColor="#6B7280"
                  autoCapitalize="words"
                  className="flex-1 py-4 text-white text-base"
                />
              </View>
            </Animated.View>

            {/* Business Name Input */}
            <Animated.View
              entering={FadeInDown.delay(250).duration(500)}
              className="mb-5"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Business Name (optional)</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 items-center justify-center mr-3">
                  <Building2 size={20} color="#8B5CF6" />
                </View>
                <TextInput
                  value={businessName}
                  onChangeText={setBusinessName}
                  placeholder="e.g., Chidi's POS Services"
                  placeholderTextColor="#6B7280"
                  className="flex-1 py-4 text-white text-base"
                />
              </View>
            </Animated.View>

            {/* Phone Input */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(500)}
              className="mb-5"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Phone Number *</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#10B981]/20 items-center justify-center mr-3">
                  <Phone size={20} color="#10B981" />
                </View>
                <Text className="text-white text-base mr-2">+234</Text>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="803 123 4567"
                  placeholderTextColor="#6B7280"
                  keyboardType="phone-pad"
                  className="flex-1 py-4 text-white text-base"
                />
              </View>
            </Animated.View>

            {/* Location Input */}
            <Animated.View
              entering={FadeInDown.delay(350).duration(500)}
              className="mb-5"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Location *</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#F59E0B]/20 items-center justify-center mr-3">
                  <MapPin size={20} color="#F59E0B" />
                </View>
                <TextInput
                  value={location}
                  onChangeText={setLocation}
                  placeholder="e.g., Ikeja, Lagos"
                  placeholderTextColor="#6B7280"
                  className="flex-1 py-4 text-white text-base"
                />
              </View>
            </Animated.View>

            {/* Initial Float Input */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(500)}
              className="mb-5"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Starting Float Balance (optional)</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#3B82F6]/20 items-center justify-center mr-3">
                  <Wallet size={20} color="#3B82F6" />
                </View>
                <Text className="text-white text-lg font-bold mr-1">₦</Text>
                <TextInput
                  value={initialFloat}
                  onChangeText={(v) => setInitialFloat(v.replace(/[^0-9]/g, ''))}
                  placeholder="0"
                  placeholderTextColor="#6B7280"
                  keyboardType="numeric"
                  className="flex-1 py-4 text-white text-base"
                />
              </View>
              <Text className="text-gray-500 text-xs mt-2 ml-1">
                You can add or adjust this later
              </Text>
            </Animated.View>
          </ScrollView>

          {/* Continue Button */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(500)}
            className="px-6 pb-8"
          >
            <Pressable
              onPress={handleContinue}
              disabled={!isValid}
              className={`py-4 rounded-2xl flex-row items-center justify-center ${
                isValid ? 'bg-[#3B82F6]' : 'bg-[#3B82F6]/30'
              }`}
            >
              <Text className="text-white text-lg font-semibold mr-2">Continue</Text>
              <ArrowRight size={20} color="#fff" />
            </Pressable>
          </Animated.View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

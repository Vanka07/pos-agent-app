import { View, Text, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Phone, ArrowRight } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore } from '@/lib/store';
import * as Haptics from 'expo-haptics';

export default function SetupProfileScreen() {
  const router = useRouter();
  const completeOnboarding = useAjoStore((s) => s.completeOnboarding);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const isValid = name.trim().length >= 2 && phone.trim().length >= 10;

  const handleContinue = () => {
    if (!isValid) return;

    const userId = Math.random().toString(36).substring(2, 15);

    completeOnboarding({
      id: userId,
      name: name.trim(),
      phone: phone.trim(),
      totalSaved: 0,
      totalReceived: 0,
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <LinearGradient
        colors={['#10B98130', '#0A0F1C']}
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
            <Text className="text-white text-3xl font-bold">Welcome to Ajo</Text>
            <Text className="text-gray-400 text-lg mt-2">
              Let's set up your profile to get started
            </Text>
          </Animated.View>

          {/* Form */}
          <View className="flex-1 px-6 pt-10">
            {/* Name Input */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Your Name</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#10B981]/20 items-center justify-center mr-3">
                  <User size={20} color="#10B981" />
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

            {/* Phone Input */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(500)}
              className="mb-6"
            >
              <Text className="text-gray-400 text-sm mb-2 ml-1">Phone Number</Text>
              <View className="flex-row items-center bg-[#1A1F2E] rounded-2xl px-4">
                <View className="w-10 h-10 rounded-full bg-[#F59E0B]/20 items-center justify-center mr-3">
                  <Phone size={20} color="#F59E0B" />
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

            {/* Info Box */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(500)}
              className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-2xl p-4 mt-4"
            >
              <Text className="text-[#3B82F6] text-sm leading-5">
                Your phone number helps group members identify you. We won't share it with anyone outside your groups.
              </Text>
            </Animated.View>
          </View>

          {/* Continue Button */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(500)}
            className="px-6 pb-8"
          >
            <Pressable
              onPress={handleContinue}
              disabled={!isValid}
              className={`py-4 rounded-2xl flex-row items-center justify-center ${
                isValid ? 'bg-[#10B981]' : 'bg-[#10B981]/30'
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

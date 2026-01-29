import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Smartphone, Shield, Zap, Heart } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function AboutScreen() {
  const router = useRouter();

  const features = [
    {
      icon: Smartphone,
      title: 'Built for POS Agents',
      description: 'Designed specifically for Nigerian POS agents to manage their daily operations.',
      color: '#10B981',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data stays on your device. We never share your business information.',
      color: '#3B82F6',
    },
    {
      icon: Zap,
      title: 'Works Offline',
      description: 'Record transactions even without internet. Data syncs when you reconnect.',
      color: '#F59E0B',
    },
  ];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center px-5 py-4">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/10 items-center justify-center mr-4"
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <Text className="text-white text-xl font-bold">About POSBook</Text>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Logo & Version */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="items-center py-8"
          >
            <LinearGradient
              colors={['#10B981', '#3B82F6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 24,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text className="text-white text-4xl font-bold">PB</Text>
            </LinearGradient>
            <Text className="text-white text-2xl font-bold mt-4">POSBook</Text>
            <Text className="text-gray-400 mt-1">Version 1.0.0</Text>
          </Animated.View>

          {/* Mission Statement */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5"
          >
            <LinearGradient
              colors={['#1E3A5F', '#0F2744']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 24, padding: 20 }}
            >
              <Text className="text-white text-lg font-semibold mb-2">Our Mission</Text>
              <Text className="text-white/80 leading-6">
                POSBook empowers Nigeria's 1 million+ POS agents with smart tools to track transactions,
                manage float, and grow their businesses. We believe every agent deserves professional-grade
                financial management tools.
              </Text>
            </LinearGradient>
          </Animated.View>

          {/* Features */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-6"
          >
            <Text className="text-white text-lg font-semibold mb-3">Why POSBook?</Text>
            <View className="bg-[#1A1F2E] rounded-2xl p-4">
              {features.map((feature, index) => (
                <View
                  key={feature.title}
                  className={`flex-row items-start ${index !== features.length - 1 ? 'mb-4 pb-4 border-b border-white/5' : ''}`}
                >
                  <View
                    className="w-12 h-12 rounded-2xl items-center justify-center mr-3"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <feature.icon size={24} color={feature.color} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-semibold text-base">{feature.title}</Text>
                    <Text className="text-gray-400 text-sm mt-1 leading-5">{feature.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Footer */}
          <Animated.View
            entering={FadeInUp.delay(400).duration(500)}
            className="items-center py-8 px-5"
          >
            <View className="flex-row items-center">
              <Text className="text-gray-500 text-sm">Made with</Text>
              <Heart size={14} color="#EF4444" fill="#EF4444" style={{ marginHorizontal: 4 }} />
              <Text className="text-gray-500 text-sm">in Nigeria</Text>
            </View>
            <Text className="text-gray-600 text-xs mt-2">© 2024 POSBook. All rights reserved.</Text>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

import { View, Text, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, TrendingUp, Shield, ChevronRight } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useState } from 'react';
import { cn } from '@/lib/cn';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const slides: OnboardingSlide[] = [
  {
    icon: <Users size={64} color="#10B981" />,
    title: 'Save Together',
    description: 'Join trusted friends and family in rotating savings groups. The traditional Ajo system, now digital.',
    color: '#10B981',
  },
  {
    icon: <TrendingUp size={64} color="#F59E0B" />,
    title: 'Grow Your Money',
    description: 'Contribute regularly and receive lump sum payouts when it\'s your turn. No interest, no fees.',
    color: '#F59E0B',
  },
  {
    icon: <Shield size={64} color="#8B5CF6" />,
    title: 'Track Everything',
    description: 'See who has paid, upcoming payouts, and your complete savings history all in one place.',
    color: '#8B5CF6',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.replace('/setup-profile');
    }
  };

  const handleSkip = () => {
    router.replace('/setup-profile');
  };

  const slide = slides[currentSlide];

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <LinearGradient
        colors={[`${slide.color}30`, '#0A0F1C']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 400 }}
      />

      <SafeAreaView className="flex-1">
        {/* Skip Button */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="flex-row justify-end px-5 pt-2"
        >
          <Pressable onPress={handleSkip} className="py-2 px-4">
            <Text className="text-gray-400 text-base">Skip</Text>
          </Pressable>
        </Animated.View>

        {/* Content */}
        <View className="flex-1 justify-center items-center px-8">
          <Animated.View
            key={currentSlide}
            entering={FadeInUp.duration(400)}
            className="items-center"
          >
            {/* Icon */}
            <View
              className="w-32 h-32 rounded-full items-center justify-center mb-8"
              style={{ backgroundColor: `${slide.color}20` }}
            >
              {slide.icon}
            </View>

            {/* Title */}
            <Text className="text-white text-3xl font-bold text-center mb-4">
              {slide.title}
            </Text>

            {/* Description */}
            <Text className="text-gray-400 text-lg text-center leading-7">
              {slide.description}
            </Text>
          </Animated.View>
        </View>

        {/* Bottom Section */}
        <View className="px-5 pb-8">
          {/* Dots Indicator */}
          <View className="flex-row justify-center mb-8">
            {slides.map((_, index) => (
              <View
                key={index}
                className={cn(
                  "h-2 rounded-full mx-1",
                  index === currentSlide
                    ? "w-8"
                    : "w-2 bg-white/20"
                )}
                style={index === currentSlide ? { backgroundColor: slide.color } : undefined}
              />
            ))}
          </View>

          {/* Next Button */}
          <Pressable
            onPress={handleNext}
            className="py-4 rounded-2xl flex-row items-center justify-center"
            style={{ backgroundColor: slide.color }}
          >
            <Text className="text-white text-lg font-semibold mr-2">
              {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
            </Text>
            <ChevronRight size={20} color="#fff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

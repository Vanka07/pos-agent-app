import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  Phone,
  FileQuestion,
  ChevronRight,
  Lightbulb,
  Calculator,
  RefreshCw,
  Calendar,
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { cn } from '@/lib/cn';

export default function HelpScreen() {
  const router = useRouter();

  const faqs = [
    {
      question: 'How do I record a transaction?',
      answer: 'Tap any Quick Action button on the Dashboard (Withdrawal, Deposit, Transfer, Bills) or tap the + button on the Transactions tab. Fill in the amount and customer details, then confirm.',
    },
    {
      question: 'What is float balance?',
      answer: 'Float is the money you have available in your POS terminal for customer transactions. When customers withdraw, your float increases. When they deposit, your float decreases.',
    },
    {
      question: 'How do I reload my float?',
      answer: 'Go to the Float tab or tap "Reload" on your Dashboard. Enter the amount, select the source (Bank, Transfer, Cash, or Agent), and confirm.',
    },
    {
      question: 'What is daily reconciliation?',
      answer: 'Reconciliation helps you close your business day. Start your day in the Reconcile tab, then close at end of day by entering your actual cash balance. Any difference is tracked as discrepancy.',
    },
    {
      question: 'How are fees calculated?',
      answer: 'Fees are calculated automatically: Withdrawals (1% up to ₦200), Deposits (0.5% up to ₦100), Transfers (1% up to ₦150), Bills (₦100 flat), Airtime (₦50 flat).',
    },
    {
      question: 'Can I edit a transaction?',
      answer: 'No, transactions cannot be edited once recorded to maintain accurate records. If you made an error, record a new correcting transaction.',
    },
  ];

  const tips = [
    {
      icon: Calculator,
      title: 'Count your cash regularly',
      description: 'Verify your physical cash matches the app balance throughout the day.',
    },
    {
      icon: RefreshCw,
      title: 'Reload before running low',
      description: 'Keep float above ₦50,000 to avoid turning customers away.',
    },
    {
      icon: Calendar,
      title: 'Close your day every night',
      description: 'Daily reconciliation helps catch errors early.',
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
          <Text className="text-white text-xl font-bold">Help & Support</Text>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Tips Section */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(500)}
            className="mx-5 mt-2"
          >
            <View className="flex-row items-center mb-3">
              <Lightbulb size={18} color="#F59E0B" />
              <Text className="text-white text-lg font-semibold ml-2">Quick Tips</Text>
            </View>
            <View className="bg-[#1A1F2E] rounded-2xl p-4">
              {tips.map((tip, index) => (
                <View
                  key={tip.title}
                  className={cn(
                    "flex-row items-start",
                    index !== tips.length - 1 && "mb-4 pb-4 border-b border-white/5"
                  )}
                >
                  <View className="w-10 h-10 rounded-full bg-[#F59E0B]/20 items-center justify-center mr-3">
                    <tip.icon size={18} color="#F59E0B" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-medium">{tip.title}</Text>
                    <Text className="text-gray-400 text-sm mt-1">{tip.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* FAQs Section */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            className="mx-5 mt-6"
          >
            <View className="flex-row items-center mb-3">
              <FileQuestion size={18} color="#3B82F6" />
              <Text className="text-white text-lg font-semibold ml-2">Frequently Asked Questions</Text>
            </View>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              {faqs.map((faq, index) => (
                <View
                  key={faq.question}
                  className={cn(
                    "p-4",
                    index !== faqs.length - 1 && "border-b border-white/5"
                  )}
                >
                  <Text className="text-white font-medium mb-2">{faq.question}</Text>
                  <Text className="text-gray-400 text-sm leading-5">{faq.answer}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Contact Section */}
          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            className="mx-5 mt-6 mb-8"
          >
            <Text className="text-white text-lg font-semibold mb-3">Still need help?</Text>
            <View className="bg-[#1A1F2E] rounded-2xl overflow-hidden">
              <Pressable className="flex-row items-center p-4 border-b border-white/5">
                <View className="w-10 h-10 rounded-full bg-[#10B981]/20 items-center justify-center mr-3">
                  <MessageCircle size={18} color="#10B981" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-medium">WhatsApp Support</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">Chat with us on WhatsApp</Text>
                </View>
                <ChevronRight size={18} color="#6B7280" />
              </Pressable>
              <Pressable className="flex-row items-center p-4 border-b border-white/5">
                <View className="w-10 h-10 rounded-full bg-[#3B82F6]/20 items-center justify-center mr-3">
                  <Mail size={18} color="#3B82F6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-medium">Email Support</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">support@posbook.ng</Text>
                </View>
                <ChevronRight size={18} color="#6B7280" />
              </Pressable>
              <Pressable className="flex-row items-center p-4">
                <View className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 items-center justify-center mr-3">
                  <Phone size={18} color="#8B5CF6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-medium">Call Support</Text>
                  <Text className="text-gray-400 text-xs mt-0.5">0800-POS-BOOK</Text>
                </View>
                <ChevronRight size={18} color="#6B7280" />
              </Pressable>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

import { View, Text, ScrollView, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Users, Plus, X, Check } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useState } from 'react';
import { useAjoStore, createNewGroup, type Member } from '@/lib/store';
import { cn } from '@/lib/cn';

type Frequency = 'daily' | 'weekly' | 'biweekly' | 'monthly';

const COLORS = [
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#14B8A6', // Teal
];

const FREQUENCIES: { key: Frequency; label: string; sublabel: string }[] = [
  { key: 'daily', label: 'Daily', sublabel: 'Every day' },
  { key: 'weekly', label: 'Weekly', sublabel: 'Every week' },
  { key: 'biweekly', label: 'Bi-weekly', sublabel: 'Every 2 weeks' },
  { key: 'monthly', label: 'Monthly', sublabel: 'Every month' },
];

export default function CreateGroupScreen() {
  const router = useRouter();
  const addGroup = useAjoStore((s) => s.addGroup);
  const currentUser = useAjoStore((s) => s.user);

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [contributionAmount, setContributionAmount] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('weekly');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [members, setMembers] = useState<Member[]>([
    { id: 'u1', name: currentUser?.name ?? '', phone: currentUser?.phone ?? '', isAdmin: true },
  ]);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');

  const isStep1Valid = name.trim().length >= 3;
  const isStep2Valid = contributionAmount.length > 0 && parseInt(contributionAmount) >= 1000;
  const isStep3Valid = members.length >= 2;

  const handleAddMember = () => {
    if (newMemberName.trim() && newMemberPhone.trim()) {
      const newMember: Member = {
        id: Math.random().toString(36).substring(2, 15),
        name: newMemberName.trim(),
        phone: newMemberPhone.trim(),
      };
      setMembers([...members, newMember]);
      setNewMemberName('');
      setNewMemberPhone('');
    }
  };

  const handleRemoveMember = (memberId: string) => {
    if (memberId === 'u1') return; // Can't remove yourself
    setMembers(members.filter((m) => m.id !== memberId));
  };

  const handleCreateGroup = () => {
    const newGroup = createNewGroup(
      name.trim(),
      description.trim(),
      parseInt(contributionAmount),
      frequency,
      members,
      selectedColor
    );
    addGroup(newGroup);
    router.back();
  };

  const formatAmount = (value: string) => {
    const num = value.replace(/[^0-9]/g, '');
    return num;
  };

  return (
    <View className="flex-1 bg-[#0A0F1C]">
      <SafeAreaView edges={['top']} className="flex-1">
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          className="px-5 pt-2 pb-4 flex-row items-center justify-between"
        >
          <Pressable
            onPress={() => (step > 1 ? setStep(step - 1) : router.back())}
            className="w-10 h-10 rounded-full bg-[#1A1F2E] items-center justify-center"
          >
            <ArrowLeft size={20} color="#fff" />
          </Pressable>
          <Text className="text-white text-lg font-semibold">Create Ajo Group</Text>
          <View className="w-10" />
        </Animated.View>

        {/* Progress Indicator */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          className="px-5 mb-6"
        >
          <View className="flex-row gap-2">
            {[1, 2, 3].map((s) => (
              <View
                key={s}
                className={cn(
                  "flex-1 h-1 rounded-full",
                  s <= step ? "bg-[#10B981]" : "bg-[#1A1F2E]"
                )}
              />
            ))}
          </View>
          <Text className="text-gray-400 text-sm mt-2">
            Step {step} of 3:{' '}
            {step === 1 && 'Group Details'}
            {step === 2 && 'Contribution Settings'}
            {step === 3 && 'Add Members'}
          </Text>
        </Animated.View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
          >
            {/* Step 1: Group Details */}
            {step === 1 && (
              <Animated.View entering={FadeInUp.delay(300).duration(400)}>
                <Text className="text-white text-xl font-bold mb-2">Name your group</Text>
                <Text className="text-gray-400 mb-6">Choose a name that everyone will recognize</Text>

                <View className="mb-6">
                  <Text className="text-gray-400 text-sm mb-2">Group Name</Text>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g., Market Women Savings"
                    placeholderTextColor="#6B7280"
                    className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
                  />
                </View>

                <View className="mb-6">
                  <Text className="text-gray-400 text-sm mb-2">Description (optional)</Text>
                  <TextInput
                    value={description}
                    onChangeText={setDescription}
                    placeholder="What is this group for?"
                    placeholderTextColor="#6B7280"
                    multiline
                    numberOfLines={3}
                    className="bg-[#1A1F2E] rounded-xl px-4 py-4 text-white text-base"
                    style={{ minHeight: 80, textAlignVertical: 'top' }}
                  />
                </View>

                <View>
                  <Text className="text-gray-400 text-sm mb-3">Group Color</Text>
                  <View className="flex-row flex-wrap gap-3">
                    {COLORS.map((color) => (
                      <Pressable
                        key={color}
                        onPress={() => setSelectedColor(color)}
                        className={cn(
                          "w-12 h-12 rounded-full items-center justify-center",
                          selectedColor === color && "border-2 border-white"
                        )}
                        style={{ backgroundColor: color }}
                      >
                        {selectedColor === color && <Check size={20} color="#fff" />}
                      </Pressable>
                    ))}
                  </View>
                </View>
              </Animated.View>
            )}

            {/* Step 2: Contribution Settings */}
            {step === 2 && (
              <Animated.View entering={FadeInUp.delay(300).duration(400)}>
                <Text className="text-white text-xl font-bold mb-2">Set contribution</Text>
                <Text className="text-gray-400 mb-6">How much will each member contribute?</Text>

                <View className="mb-6">
                  <Text className="text-gray-400 text-sm mb-2">Contribution Amount (₦)</Text>
                  <View className="flex-row items-center bg-[#1A1F2E] rounded-xl px-4">
                    <Text className="text-white text-2xl font-bold">₦</Text>
                    <TextInput
                      value={contributionAmount}
                      onChangeText={(v) => setContributionAmount(formatAmount(v))}
                      placeholder="50,000"
                      placeholderTextColor="#6B7280"
                      keyboardType="numeric"
                      className="flex-1 py-4 ml-2 text-white text-2xl font-bold"
                    />
                  </View>
                  {contributionAmount && parseInt(contributionAmount) < 1000 && (
                    <Text className="text-[#EF4444] text-xs mt-2">
                      Minimum contribution is ₦1,000
                    </Text>
                  )}
                </View>

                <View>
                  <Text className="text-gray-400 text-sm mb-3">Frequency</Text>
                  <View className="gap-3">
                    {FREQUENCIES.map((freq) => (
                      <Pressable
                        key={freq.key}
                        onPress={() => setFrequency(freq.key)}
                        className={cn(
                          "flex-row items-center p-4 rounded-xl border",
                          frequency === freq.key
                            ? "bg-[#10B981]/20 border-[#10B981]"
                            : "bg-[#1A1F2E] border-transparent"
                        )}
                      >
                        <View
                          className={cn(
                            "w-5 h-5 rounded-full border-2 items-center justify-center mr-3",
                            frequency === freq.key
                              ? "border-[#10B981] bg-[#10B981]"
                              : "border-gray-500"
                          )}
                        >
                          {frequency === freq.key && <Check size={12} color="#fff" />}
                        </View>
                        <View>
                          <Text className="text-white font-medium">{freq.label}</Text>
                          <Text className="text-gray-400 text-xs">{freq.sublabel}</Text>
                        </View>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </Animated.View>
            )}

            {/* Step 3: Add Members */}
            {step === 3 && (
              <Animated.View entering={FadeInUp.delay(300).duration(400)}>
                <Text className="text-white text-xl font-bold mb-2">Add members</Text>
                <Text className="text-gray-400 mb-6">
                  Minimum 2 members. Each member gets one payout in rotation.
                </Text>

                {/* Add Member Form */}
                <View className="bg-[#1A1F2E] rounded-xl p-4 mb-4">
                  <TextInput
                    value={newMemberName}
                    onChangeText={setNewMemberName}
                    placeholder="Member name"
                    placeholderTextColor="#6B7280"
                    className="bg-[#0A0F1C] rounded-lg px-4 py-3 text-white text-base mb-3"
                  />
                  <TextInput
                    value={newMemberPhone}
                    onChangeText={setNewMemberPhone}
                    placeholder="Phone number (e.g., +234 803...)"
                    placeholderTextColor="#6B7280"
                    keyboardType="phone-pad"
                    className="bg-[#0A0F1C] rounded-lg px-4 py-3 text-white text-base mb-3"
                  />
                  <Pressable
                    onPress={handleAddMember}
                    disabled={!newMemberName.trim() || !newMemberPhone.trim()}
                    className={cn(
                      "flex-row items-center justify-center py-3 rounded-lg",
                      newMemberName.trim() && newMemberPhone.trim()
                        ? "bg-[#10B981]"
                        : "bg-[#10B981]/30"
                    )}
                  >
                    <Plus size={20} color="#fff" />
                    <Text className="text-white font-semibold ml-2">Add Member</Text>
                  </Pressable>
                </View>

                {/* Members List */}
                <Text className="text-gray-400 text-sm mb-3">{members.length} Members</Text>
                <View className="bg-[#1A1F2E] rounded-xl overflow-hidden">
                  {members.map((member, index) => (
                    <View
                      key={member.id}
                      className={cn(
                        "flex-row items-center p-4",
                        index !== members.length - 1 && "border-b border-white/5"
                      )}
                    >
                      <View
                        className="w-10 h-10 rounded-full items-center justify-center mr-3"
                        style={{ backgroundColor: `${selectedColor}30` }}
                      >
                        <Text style={{ color: selectedColor }} className="font-bold">
                          {member.name.charAt(0)}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <View className="flex-row items-center">
                          <Text className="text-white font-medium">{member.name}</Text>
                          {member.isAdmin && (
                            <View className="ml-2 bg-[#F59E0B]/20 px-2 py-0.5 rounded-full">
                              <Text className="text-[#F59E0B] text-xs">You</Text>
                            </View>
                          )}
                        </View>
                        <Text className="text-gray-400 text-sm">{member.phone}</Text>
                      </View>
                      {!member.isAdmin && (
                        <Pressable
                          onPress={() => handleRemoveMember(member.id)}
                          className="w-8 h-8 rounded-full bg-[#EF4444]/20 items-center justify-center"
                        >
                          <X size={16} color="#EF4444" />
                        </Pressable>
                      )}
                    </View>
                  ))}
                </View>

                {/* Pool Preview */}
                {members.length >= 2 && contributionAmount && (
                  <View className="mt-4 bg-[#10B981]/20 border border-[#10B981]/30 rounded-xl p-4">
                    <Text className="text-[#10B981] text-sm font-medium mb-1">Pool Preview</Text>
                    <Text className="text-white text-2xl font-bold">
                      ₦{(parseInt(contributionAmount) * members.length).toLocaleString()}
                    </Text>
                    <Text className="text-gray-400 text-xs mt-1">
                      Each member will receive this amount on their turn
                    </Text>
                  </View>
                )}
              </Animated.View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Button */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(500)}
          className="px-5 pb-5"
        >
          <Pressable
            onPress={() => {
              if (step < 3) {
                setStep(step + 1);
              } else {
                handleCreateGroup();
              }
            }}
            disabled={
              (step === 1 && !isStep1Valid) ||
              (step === 2 && !isStep2Valid) ||
              (step === 3 && !isStep3Valid)
            }
            className={cn(
              "py-4 rounded-xl items-center",
              ((step === 1 && isStep1Valid) ||
                (step === 2 && isStep2Valid) ||
                (step === 3 && isStep3Valid))
                ? "bg-[#10B981]"
                : "bg-[#10B981]/30"
            )}
          >
            <Text className="text-white text-lg font-semibold">
              {step < 3 ? 'Continue' : 'Create Group'}
            </Text>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

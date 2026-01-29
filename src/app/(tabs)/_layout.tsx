import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Receipt, Wallet, ClipboardCheck } from 'lucide-react-native';
import { View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#0A0F1C',
          borderTopColor: '#1A1F2E',
          borderTopWidth: 1,
          height: 85,
          paddingTop: 10,
          paddingBottom: 25,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#3B82F620' : 'transparent',
                borderRadius: 12,
                padding: 8,
              }}
            >
              <Home size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Transactions',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#3B82F620' : 'transparent',
                borderRadius: 12,
                padding: 8,
              }}
            >
              <Receipt size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="float"
        options={{
          title: 'Float',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#3B82F620' : 'transparent',
                borderRadius: 12,
                padding: 8,
              }}
            >
              <Wallet size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reconcile"
        options={{
          title: 'Reconcile',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#3B82F620' : 'transparent',
                borderRadius: 12,
                padding: 8,
              }}
            >
              <ClipboardCheck size={22} color={color} />
            </View>
          ),
        }}
      />
      {/* Hide old Ajo files from tabs */}
      <Tabs.Screen name="two" options={{ href: null }} />
      <Tabs.Screen name="groups" options={{ href: null }} />
      <Tabs.Screen name="activity" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ href: null }} />
    </Tabs>
  );
}

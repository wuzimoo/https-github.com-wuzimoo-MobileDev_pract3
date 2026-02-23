import React from 'react';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Головна — BOLOHAN',
        }}
      />
      <Tabs.Screen
        name="sandbox"
        options={{
          title: 'Пісочниця — BOLOHAN',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профіль — BOLOHAN',
        }}
      />
    </Tabs>
  );
}

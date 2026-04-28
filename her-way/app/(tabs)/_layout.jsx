import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';
import { PhaseProvider } from '../../context/PhaseContext';

function TabIcon({ emoji, label, focused, color }) {
  return (
    <View style={styles.iconWrap}>
      <Text style={[styles.emoji, { opacity: focused ? 1 : 0.45 }]}>{emoji}</Text>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <PhaseProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.hotPink,
          tabBarInactiveTintColor: colors.subtext,
          tabBarShowLabel: false,
        }}
      >
        <Tabs.Screen name="index" options={{ tabBarIcon: ({ focused, color }) => <TabIcon emoji="🏠" label="Home" focused={focused} color={color} /> }} />
        <Tabs.Screen name="symptoms" options={{ tabBarIcon: ({ focused, color }) => <TabIcon emoji="📊" label="Symptoms" focused={focused} color={color} /> }} />
        <Tabs.Screen name="food" options={{ tabBarIcon: ({ focused, color }) => <TabIcon emoji="🥗" label="Food" focused={focused} color={color} /> }} />
        <Tabs.Screen name="records" options={{ tabBarIcon: ({ focused, color }) => <TabIcon emoji="📋" label="Records" focused={focused} color={color} /> }} />
      </Tabs>
    </PhaseProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: colors.white, borderTopColor: colors.border, borderTopWidth: 1, height: 72, paddingBottom: 12 },
  iconWrap: { alignItems: 'center', gap: 2 },
  emoji: { fontSize: 22 },
  label: { fontSize: 10, fontFamily: 'Inter_400Regular' },
});

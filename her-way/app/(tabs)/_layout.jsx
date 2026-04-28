import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';
import { PhaseProvider } from '../../context/PhaseContext';

// Clean unicode symbols — no emojis, accent colored when active
const TAB_ICONS = {
  index:    { symbol: '⌂', label: 'Home' },
  symptoms: { symbol: '◈', label: 'Symptoms' },
  food:     { symbol: '✦', label: 'Food' },
  records:  { symbol: '☰', label: 'Records' },
};

function TabIcon({ name, focused }) {
  const { symbol } = TAB_ICONS[name];
  return (
    <View style={styles.iconWrap}>
      <Text style={[styles.symbol, focused ? styles.symbolActive : styles.symbolInactive]}>
        {symbol}
      </Text>
      {focused && <View style={styles.activeDot} />}
    </View>
  );
}

export default function TabLayout() {
  return (
    <PhaseProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.hotPink,
          tabBarInactiveTintColor: colors.subtext,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: '',
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => <TabIcon name="index" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="symptoms"
          options={{
            title: '',
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => <TabIcon name="symptoms" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="food"
          options={{
            title: '',
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => <TabIcon name="food" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="records"
          options={{
            title: '',
            tabBarLabel: () => null,
            tabBarIcon: ({ focused }) => <TabIcon name="records" focused={focused} />,
          }}
        />
      </Tabs>
    </PhaseProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 82,
    paddingBottom: 12,
    paddingTop: 10,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  symbol: {
    fontSize: 32,
    lineHeight: 36,
  },
  symbolActive: {
    color: colors.hotPink,
  },
  symbolInactive: {
    color: colors.subtext,
    opacity: 0.5,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.hotPink,
  },
});

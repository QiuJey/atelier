import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/theme';
import { HomeIcon, ExploreIcon, SavedIcon, ProfileIcon } from '../../components/TabIcons';

function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'index', label: 'Home', Icon: HomeIcon },
    { name: 'explore', label: 'Explore', Icon: ExploreIcon },
    { name: 'saved', label: 'Saved', Icon: SavedIcon },
    { name: 'profile', label: 'Profile', Icon: ProfileIcon },
  ];

  const routeNames = state.routes.map((r: any) => r.name);

  return (
    <View style={{ backgroundColor: C.background }}>
      <View style={[styles.tabBar, { borderTopColor: C.hairline }]}>
        {tabs.map((tab) => {
          const routeIndex = routeNames.indexOf(tab.name);
          const isFocused = state.index === routeIndex;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: state.routes[routeIndex]?.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(tab.name);
            }
          };

          return (
            <TouchableOpacity key={tab.name} style={styles.tabItem} onPress={onPress} activeOpacity={0.7}>
              <tab.Icon active={isFocused} size={22} />
              <Text style={[styles.tabLabel, isFocused ? styles.tabLabelActive : styles.tabLabelInactive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={[styles.homeIndicator, { marginBottom: Math.max(insets.bottom - 8, 8) }]}>
        <View style={styles.homeIndicatorBar} />
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="saved" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    paddingTop: 12,
    paddingBottom: 4,
    backgroundColor: C.background,
    height: 64,
    borderTopWidth: 1,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 8,
    fontFamily: 'DMSans_500Medium',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  tabLabelActive: { color: C.accent },
  tabLabelInactive: { color: C.muted },
  homeIndicator: { alignItems: 'center', paddingTop: 4 },
  homeIndicatorBar: { width: 128, height: 5, backgroundColor: C.text, borderRadius: 9999, opacity: 0.18 },
});
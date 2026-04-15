import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/theme';
import { ChevronRight } from '../../components/TabIcons';
import Svg, { Path } from 'react-native-svg';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [newArrivals, setNewArrivals] = useState(true);

  const GroupLabel = ({ label }: { label: string }) => (
    <Text style={styles.groupLabel}>{label}</Text>
  );

  const SettingsRow = ({ label, value, onPress, textColor, rightElement }: { label: string; value?: string; onPress?: () => void; textColor?: string; rightElement?: React.ReactNode }) => (
    <TouchableOpacity style={styles.settingsRow} onPress={onPress}>
      <Text style={[styles.rowLabel, textColor ? { color: textColor } : {}]}>{label}</Text>
      {rightElement || (
        <View style={styles.rowRight}>
          {value && <Text style={styles.rowValue}>{value}</Text>}
          <ChevronRight color={textColor || C.muted} />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      {/* Nav bar */}
      <View style={[styles.navBarOuter, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
            <Path d="M11.5 4L7 9L11.5 14" stroke={C.text} strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="miter" />
          </Svg>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Settings</Text>
        </View>

        {/* Account */}
        <GroupLabel label="Account" />
        <View style={styles.group}>
          <SettingsRow label="Edit Profile" />
          <SettingsRow label="Change Password" />
          <SettingsRow label="Connected Apps" />
        </View>

        {/* Notifications */}
        <GroupLabel label="Notifications" />
        <View style={styles.group}>
          <View style={styles.settingsRow}>
            <Text style={styles.rowLabel}>Push Notifications</Text>
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: C.hairline, true: C.accent }}
              thumbColor={C.background}
            />
          </View>
          <View style={styles.settingsRow}>
            <Text style={styles.rowLabel}>Email Digest</Text>
            <Switch
              value={emailDigest}
              onValueChange={setEmailDigest}
              trackColor={{ false: C.hairline, true: C.accent }}
              thumbColor={C.background}
            />
          </View>
          <View style={[styles.settingsRow, styles.lastRow]}>
            <Text style={styles.rowLabel}>New Arrivals Alerts</Text>
            <Switch
              value={newArrivals}
              onValueChange={setNewArrivals}
              trackColor={{ false: C.hairline, true: C.accent }}
              thumbColor={C.background}
            />
          </View>
        </View>

        {/* Preferences */}
        <GroupLabel label="Preferences" />
        <View style={styles.group}>
          <SettingsRow label="Preferred Currency" value="GBP £" />
          <SettingsRow label="Language" value="English" />
        </View>

        {/* Privacy */}
        <GroupLabel label="Privacy" />
        <View style={styles.group}>
          <SettingsRow label="Data & Privacy" />
          <SettingsRow label="Delete Account" textColor={C.danger} />
        </View>

        <View style={styles.divider} />

        {/* Sign out & version */}
        <View style={styles.signOutSection}>
          <TouchableOpacity>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
          <Text style={styles.versionText}>Version 2.4.1 (Build 412)</Text>
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBarOuter: { paddingHorizontal: 28, paddingBottom: 4 },
  backBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -12 },
  screenHeader: { paddingHorizontal: 28, paddingBottom: 24 },
  screenTitle: { fontFamily: 'CormorantGaramond_300Light', fontSize: 42, letterSpacing: -0.5, lineHeight: 46, color: C.text },
  groupLabel: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', paddingHorizontal: 28, marginBottom: 8 },
  group: { backgroundColor: C.surface, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.hairline, marginBottom: 28 },
  settingsRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 28, height: 52, borderBottomWidth: 1, borderBottomColor: C.hairline,
    backgroundColor: C.surface,
  },
  lastRow: { borderBottomWidth: 0 },
  rowLabel: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: C.text },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowValue: { fontFamily: 'DMSans_300Light', fontSize: 14, color: C.muted },
  divider: { height: 1, backgroundColor: C.hairline, marginBottom: 28 },
  signOutSection: { alignItems: 'center', gap: 10 },
  signOutText: { fontFamily: 'DMSans_400Regular', fontSize: 13, letterSpacing: 1, color: C.muted, textTransform: 'uppercase' },
  versionText: { fontFamily: 'DMSans_300Light', fontSize: 10, letterSpacing: 1, color: '#C5BFB8' },
});
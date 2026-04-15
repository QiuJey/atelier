import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../../constants/theme';
import { ChevronRight } from '../../components/TabIcons';
import Svg, { Circle, Path, Rect, Line } from 'react-native-svg';

const NAV_ROWS = [
  { id: 'orders', label: 'My Orders', badge: null },
  { id: 'preferences', label: 'My Preferences', badge: null },
  { id: 'membership', label: 'Membership & Benefits', badge: 'Atelier Gold' },
  { id: 'refer', label: 'Refer a Friend', badge: null },
];

const CURATED = [
  { id: '1', house: 'Maison Valenté', name: 'Ivory Silk\nColumn Dress', price: '€ 2,850', image: IMAGES.curated1 },
  { id: '2', house: 'Rondeau Atelier', name: 'Double-faced\nCashmere Coat', price: '€ 5,400', image: IMAGES.curated2 },
  { id: '3', house: 'Léon Duchamp', name: 'Chalk Wool\nStructured Blazer', price: '€ 3,200', image: IMAGES.curated3 },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      {/* Nav bar */}
      <View style={[styles.navBar, { paddingTop: insets.top + 8 }]}>
        <View style={{ width: 44 }} />
        <Text style={styles.navTitle}>Profile</Text>
        <TouchableOpacity style={styles.navIconBtn} onPress={() => router.push('/(tabs)/settings')}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="3" stroke={C.muted} strokeWidth="1.2" />
            <Path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={C.muted} strokeWidth="1.2" strokeLinecap="round" />
          </Svg>
        </TouchableOpacity>
      </View>
      <View style={styles.navBorder} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar + name */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: IMAGES.avatar }} style={styles.avatar} contentFit="cover" />
          <View style={styles.nameGroup}>
            <Text style={styles.name}>Isabelle Fontaine</Text>
            <Text style={styles.memberSince}>Member since 2023</Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.rule} />

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { value: '47', label: 'Pieces Saved' },
            { value: '12', label: 'Houses Followed' },
            { value: '4', label: 'Seasons Active' },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <View style={styles.statDivider} />}
              <View style={styles.stat}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        <View style={styles.rule} />

        {/* Nav rows */}
        <View style={styles.navRows}>
          {NAV_ROWS.map((row) => (
            <TouchableOpacity key={row.id} style={styles.navRow}>
              <Text style={styles.navRowLabel}>{row.label}</Text>
              <View style={styles.navRowRight}>
                {row.badge && <View style={styles.badge}><Text style={styles.badgeText}>{row.badge}</Text></View>}
                <ChevronRight color={C.accent} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Curated For You */}
        <View style={styles.curatedSection}>
          <View style={styles.curatedHeader}>
            <View>
              <Text style={styles.curatedEyebrow}>Selected for You</Text>
              <Text style={styles.curatedHeading}>Curated For You</Text>
            </View>
            <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 28, gap: 12 }}>
            {CURATED.map((item) => (
              <TouchableOpacity key={item.id} style={styles.curatedCard} onPress={() => router.push(`/collection/${item.id}`)}>
                <Image source={{ uri: item.image }} style={styles.curatedImage} contentFit="cover" />
                <Text style={styles.curatedHouse}>{item.house}</Text>
                <Text style={styles.curatedName}>{item.name}</Text>
                <Text style={styles.curatedPrice}>{item.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Sign out */}
        <View style={styles.signOutSection}>
          <TouchableOpacity style={styles.signOutBtn}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 28, paddingBottom: 12 },
  navTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 18, letterSpacing: 1, color: C.text },
  navIconBtn: { width: 44, alignItems: 'center', justifyContent: 'center' },
  navBorder: { height: 1, backgroundColor: C.hairline },
  profileHeader: { flexDirection: 'row', alignItems: 'center', padding: 28, gap: 18 },
  avatar: { width: 60, height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: C.accent },
  nameGroup: { flex: 1 },
  name: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 24, letterSpacing: 0.3, color: C.text, lineHeight: 29, marginBottom: 4 },
  memberSince: { fontFamily: 'DMSans_300Light', fontSize: 11, letterSpacing: 1.5, color: C.muted, textTransform: 'uppercase' },
  editButton: { borderWidth: 1, borderColor: C.hairline, paddingHorizontal: 14, paddingVertical: 7 },
  editButtonText: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 2, color: C.muted, textTransform: 'uppercase' },
  rule: { height: 1, backgroundColor: C.hairline, marginHorizontal: 28 },
  statsRow: { flexDirection: 'row', alignItems: 'stretch', paddingVertical: 24, paddingHorizontal: 28 },
  stat: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { fontFamily: 'CormorantGaramond_300Light', fontSize: 28, lineHeight: 28, color: C.text, letterSpacing: -0.3 },
  statLabel: { fontFamily: 'DMSans_500Medium', fontSize: 8.5, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', textAlign: 'center' },
  statDivider: { width: 1, backgroundColor: C.hairline, marginVertical: 4 },
  navRows: { paddingTop: 8 },
  navRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 28, height: 56, borderBottomWidth: 1, borderBottomColor: C.hairline,
  },
  navRowLabel: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: C.text },
  navRowRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.hairline, paddingHorizontal: 7, paddingVertical: 3 },
  badgeText: { fontFamily: 'DMSans_500Medium', fontSize: 8, letterSpacing: 2, color: C.accent, textTransform: 'uppercase' },
  curatedSection: { paddingTop: 28, paddingBottom: 24 },
  curatedHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 28, marginBottom: 16 },
  curatedEyebrow: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 4 },
  curatedHeading: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 20, letterSpacing: 0.3, color: C.text },
  seeAll: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 2, color: C.muted, textTransform: 'uppercase' },
  curatedCard: { width: 140 },
  curatedImage: { width: 140, height: 178, marginBottom: 10 },
  curatedHouse: { fontFamily: 'DMSans_500Medium', fontSize: 8, letterSpacing: 2.5, color: C.accent, textTransform: 'uppercase', marginBottom: 3 },
  curatedName: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 14, lineHeight: 18, color: C.text, marginBottom: 4 },
  curatedPrice: { fontFamily: 'DMSans_300Light', fontSize: 11, color: C.muted },
  signOutSection: { borderTopWidth: 1, borderTopColor: C.hairline, alignItems: 'center' },
  signOutBtn: { paddingVertical: 18, paddingHorizontal: 28 },
  signOutText: { fontFamily: 'DMSans_400Regular', fontSize: 11, letterSpacing: 2, color: C.muted, textTransform: 'uppercase' },
});
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../../constants/theme';
import { SearchIcon } from '../../components/TabIcons';
import Svg, { Path, Line } from 'react-native-svg';

const FILTERS = ['All', 'Paintings', 'Sculpture', 'Fresco', 'Tempera', 'Drawing'];

const GRID_ITEMS = [
  { id: '1', house: 'Michelangelo', name: 'David\n1501–1504', price: 'Marble Sculpture', image: IMAGES.fashion1, tall: true },
  { id: '2', house: 'Titian', name: 'Portrait of a\nVenetian Gentleman', price: 'Oil on Canvas', image: IMAGES.perfume, tall: false },
  { id: '3', house: 'Raphael', name: 'Sistine Madonna\n1512', price: 'Oil on Canvas', image: IMAGES.fashion2, tall: false },
  { id: '4', house: 'Botticelli', name: 'Birth of Venus\nc. 1485', price: 'Tempera on Panel', image: IMAGES.handbag, tall: true },
  { id: '5', house: 'Leonardo da Vinci', name: 'Lady with an\nErmine, 1489', price: 'Oil on Panel', image: IMAGES.fashion3, tall: false },
  { id: '6', house: 'Titian', name: 'Venus of Urbino\n1538', price: 'Oil on Canvas', image: IMAGES.handbag2, tall: false },
];

export default function ExploreScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const insets = useSafeAreaInsets();
  const leftColumn = GRID_ITEMS.filter((_, i) => i % 2 === 0);
  const rightColumn = GRID_ITEMS.filter((_, i) => i % 2 !== 0);

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      {/* Nav bar */}
      <View style={[styles.navBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.navIconBtn}>
          <Svg width={18} height={14} viewBox="0 0 18 14" fill="none">
            <Line x1="0" y1="1" x2="18" y2="1" stroke={C.text} strokeWidth="1" strokeLinecap="square" />
            <Line x1="3" y1="7" x2="15" y2="7" stroke={C.text} strokeWidth="1" strokeLinecap="square" />
            <Line x1="6" y1="13" x2="12" y2="13" stroke={C.text} strokeWidth="1" strokeLinecap="square" />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.navTitle}>Explore</Text>
        <TouchableOpacity style={styles.navIconBtn} />
      </View>
      <View style={styles.navBorder} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchBar}>
            <SearchIcon size={16} color={C.accent} />
            <Text style={styles.searchPlaceholder}>Search paintings, artists, periods…</Text>
          </View>
        </View>

        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContainer}>
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, activeFilter === f ? styles.chipActive : styles.chipInactive]}
              onPress={() => setActiveFilter(f)}
            >
              <Text style={[styles.chipText, activeFilter === f ? styles.chipTextActive : styles.chipTextInactive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Results count */}
        <View style={styles.resultsRow}>
          <Text style={styles.resultsCount}>248 Works</Text>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortLabel}>Curated</Text>
            <Svg width={10} height={6} viewBox="0 0 10 6" fill="none">
              <Path d="M1 1L5 5L9 1" stroke={C.muted} strokeWidth="0.8" strokeLinecap="square" />
            </Svg>
          </TouchableOpacity>
        </View>

        {/* Masonry Grid */}
        <View style={styles.masonryGrid}>
          <View style={styles.masonryColumn}>
            {leftColumn.map((item) => (
              <GridCard key={item.id} item={item} tall={item.tall} />
            ))}
          </View>
          <View style={[styles.masonryColumn, { marginTop: 32 }]}>
            {rightColumn.map((item) => (
              <GridCard key={item.id} item={item} tall={item.tall} />
            ))}
          </View>
        </View>
        <View style={{ height: 16 }} />
      </ScrollView>
    </View>
  );
}

function GridCard({ item, tall }: { item: (typeof GRID_ITEMS)[0]; tall: boolean }) {
  return (
    <TouchableOpacity style={styles.gridCard} onPress={() => router.push(`/collection/${item.id}`)}>
      <Image source={{ uri: item.image }} style={[styles.gridImage, { height: tall ? 260 : 180 }]} contentFit="cover" />
      <View style={styles.gridCaption}>
        <Text style={styles.gridHouse}>{item.house}</Text>
        <Text style={styles.gridName}>{item.name}</Text>
        <Text style={styles.gridPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 28, paddingBottom: 12 },
  navTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 22, letterSpacing: 1, color: C.text },
  navIconBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  navBorder: { height: 1, backgroundColor: C.hairline },
  searchWrapper: { paddingHorizontal: 28, paddingTop: 20, paddingBottom: 16 },
  searchBar: { borderWidth: 1, borderColor: C.hairline, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 11 },
  searchPlaceholder: { fontFamily: 'DMSans_300Light', fontSize: 13, color: C.muted, letterSpacing: 0.3 },
  filtersContainer: { paddingHorizontal: 28, gap: 10, paddingBottom: 20 },
  chip: { paddingHorizontal: 16, paddingVertical: 6, borderWidth: 1 },
  chipActive: { backgroundColor: C.accent, borderColor: C.accent },
  chipInactive: { backgroundColor: 'transparent', borderColor: C.hairline },
  chipText: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' },
  chipTextActive: { color: C.background },
  chipTextInactive: { color: C.muted },
  resultsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 28, marginBottom: 16 },
  resultsCount: { fontFamily: 'DMSans_400Regular', fontSize: 10, letterSpacing: 3, color: C.muted, textTransform: 'uppercase' },
  sortBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  sortLabel: { fontFamily: 'DMSans_400Regular', fontSize: 10, letterSpacing: 3, color: C.muted, textTransform: 'uppercase' },
  masonryGrid: { flexDirection: 'row', paddingHorizontal: 16, gap: 12 },
  masonryColumn: { flex: 1 },
  gridCard: { marginBottom: 20 },
  gridImage: { width: '100%' },
  gridCaption: { paddingTop: 9 },
  gridHouse: { fontFamily: 'DMSans_500Medium', fontSize: 8, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 3 },
  gridName: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 14, lineHeight: 18, color: C.text, marginBottom: 4 },
  gridPrice: { fontFamily: 'DMSans_300Light', fontSize: 11, color: C.muted },
});
import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  FlatList, useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../../constants/theme';
import Svg, { Path } from 'react-native-svg';

const ARRIVALS = [
  { id: '1', house: 'LEONARDO DA VINCI', title: 'La Gioconda\n(Mona Lisa)', price: 'c. 1503–1519', image: IMAGES.fashion1 },
  { id: '2', house: 'RAFFAELLO SANZIO', title: 'Lady with an\nErmine', price: 'c. 1489–1490', image: IMAGES.fashion2 },
  { id: '3', house: 'SANDRO BOTTICELLI', title: 'Birth of Venus\n(Detail)', price: 'c. 1484–1486', image: IMAGES.fashion3 },
];

const CURATED = [
  { id: '1', label: 'ARTIST PROFILE', title: "Raphael's Divine\nHarmony", meta: 'The sacred geometry and proportion concealed within the School of Athens.', image: IMAGES.designer, routeId: 'raphael' },
  { id: '2', label: 'COLLECTION STUDY', title: 'The Florentine\nMasters of Light', meta: '12 masterworks across 4 centuries, selected by our curators.', image: IMAGES.fashion1, routeId: 'florentine' },
  { id: '3', label: 'TECHNIQUE STUDY', title: 'When Pigment\nBecame Eternal', meta: 'How Leonardo perfected sfumato — the technique that changed painting forever.', image: IMAGES.fashion3, routeId: 'sfumato' },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.background }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 16 }}
    >
      {/* Hero */}
      <View style={[styles.heroContainer, { height: 480 }]}>
        <Image source={{ uri: IMAGES.hero }} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
        <LinearGradient
          colors={['rgba(0,0,0,0.08)', 'rgba(0,0,0,0.15)', 'rgba(0,0,0,0.72)', 'rgba(0,0,0,0.85)']}
          locations={[0, 0.4, 0.8, 1.0]}
          style={StyleSheet.absoluteFill}
        />
        {/* Wordmark */}
        <View style={[styles.heroWordmark, { top: insets.top + 12 }]}>
          <Text style={styles.heroWordmarkText}>ATELIER</Text>
        </View>
        {/* Editorial content */}
        <View style={styles.heroContent}>
          <Text style={styles.heroLabel}>EXHIBITION · RENAISSANCE MASTERS</Text>
          <Text style={styles.heroHeadline}>The Art of{'\n'}<Text style={styles.heroHeadlineItalic}>Divine Proportion</Text></Text>
          <Text style={styles.heroSubhead}>A journey through the eternal masterworks of Leonardo, Raphael, and Michelangelo — the triumvirate who redefined beauty.</Text>
          <View style={styles.heroCTARow}>
            <TouchableOpacity>
              <Text style={styles.heroCTA}>Read Feature</Text>
            </TouchableOpacity>
            <View style={styles.heroCTADivider} />
            <TouchableOpacity>
              <Text style={styles.heroCTASecondary}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* New Arrivals */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>New Arrivals</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 28, gap: 16 }}>
          {ARRIVALS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.arrivalCard}
              onPress={() => router.push(`/collection/${item.id}`)}
            >
              <Image source={{ uri: item.image }} style={styles.arrivalImage} contentFit="cover" />
              <View style={styles.arrivalInfo}>
                <Text style={styles.arrivalHouse}>{item.house}</Text>
                <Text style={styles.arrivalTitle}>{item.title}</Text>
                <Text style={styles.arrivalPrice}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.hairline} />

      {/* Featured House */}
      <View style={styles.section}>
        <View style={[styles.sectionHeader, { paddingHorizontal: 28 }]}>
          <Text style={styles.sectionLabel}>Featured House</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/artist/margiela')} activeOpacity={0.9}>
          <View style={styles.featuredImageWrap}>
            <Image source={{ uri: IMAGES.museum }} style={styles.featuredImage} contentFit="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.55)']}
              locations={[0.5, 1.0]}
              style={StyleSheet.absoluteFill}
            />
            <Text style={styles.featuredImageHouse}>LEONARDO DA VINCI · MILAN, c. 1495</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.featuredContent}>
          <Text style={styles.featuredTitle}>The Last Supper —{'\n'}<Text style={styles.featuredTitleItalic}>A Spatial Revelation</Text></Text>
          <Text style={styles.featuredDesc}>Painted directly onto the refectory wall of Santa Maria delle Grazie, Leonardo's composition captures the precise instant of divine revelation — twelve apostles frozen in eternal drama.</Text>
          <TouchableOpacity onPress={() => router.push('/artist/leonardo')}>
            <Text style={styles.featuredCTA}>Explore Artist</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.hairline} />

      {/* Curated This Week */}
      <View style={[styles.section, { paddingHorizontal: 0 }]}>
        <View style={[styles.sectionHeader, { paddingHorizontal: 28 }]}>
          <Text style={styles.sectionLabel}>Curated This Week</Text>
          <TouchableOpacity><Text style={styles.viewAll}>See All</Text></TouchableOpacity>
        </View>
        {CURATED.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.curatedItem}
            onPress={() => router.push(`/collection/${item.routeId}`)}
          >
            <Image source={{ uri: item.image }} style={styles.curatedImage} contentFit="cover" />
            <View style={styles.curatedInfo}>
              <Text style={styles.curatedLabel}>{item.label}</Text>
              <Text style={styles.curatedTitle}>{item.title}</Text>
              <Text style={styles.curatedMeta}>{item.meta}</Text>
            </View>
            <View style={styles.curatedChevron}>
              <Svg width={7} height={12} viewBox="0 0 7 12" fill="none">
                <Path d="M1 1L6 6L1 11" stroke={C.muted} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heroContainer: { position: 'relative', width: '100%' },
  heroWordmark: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  heroWordmarkText: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 13, letterSpacing: 6, color: 'rgba(255,255,255,0.92)' },
  heroContent: { position: 'absolute', bottom: 0, left: 28, right: 28, paddingBottom: 28 },
  heroLabel: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.accent, textTransform: 'uppercase', marginBottom: 8 },
  heroHeadline: { fontFamily: 'CormorantGaramond_300Light', fontSize: 34, lineHeight: 39, letterSpacing: -0.3, color: '#fff', marginBottom: 12 },
  heroHeadlineItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  heroSubhead: { fontFamily: 'DMSans_300Light', fontSize: 12, lineHeight: 19, color: 'rgba(255,255,255,0.78)', maxWidth: 260, marginBottom: 20 },
  heroCTARow: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  heroCTA: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 3, color: '#fff', textTransform: 'uppercase', borderBottomWidth: 1, borderBottomColor: C.accent, paddingBottom: 2 },
  heroCTADivider: { width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.3)' },
  heroCTASecondary: { fontFamily: 'DMSans_400Regular', fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase' },

  section: { paddingTop: 32, paddingBottom: 24 },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 20 },
  sectionLabel: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.accent, textTransform: 'uppercase' },
  viewAll: { fontFamily: 'DMSans_400Regular', fontSize: 9, letterSpacing: 2, color: C.muted, textTransform: 'uppercase' },

  arrivalCard: { width: 148 },
  arrivalImage: { width: 148, height: 190 },
  arrivalInfo: { paddingTop: 12 },
  arrivalHouse: { fontFamily: 'DMSans_500Medium', fontSize: 8.5, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', marginBottom: 4 },
  arrivalTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 15, lineHeight: 19, color: C.text, marginBottom: 6 },
  arrivalPrice: { fontFamily: 'CormorantGaramond_300Light', fontSize: 14, color: C.accent },

  hairline: { height: 1, backgroundColor: C.hairline, marginHorizontal: 28 },

  featuredImageWrap: { height: 260, marginHorizontal: 28, overflow: 'hidden', position: 'relative' },
  featuredImage: { width: '100%', height: '100%' },
  featuredImageHouse: { position: 'absolute', bottom: 16, left: 16, fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' },
  featuredContent: { paddingTop: 20, paddingHorizontal: 28 },
  featuredTitle: { fontFamily: 'CormorantGaramond_300Light', fontSize: 26, lineHeight: 31, color: C.text, letterSpacing: -0.3, marginBottom: 8 },
  featuredTitleItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  featuredDesc: { fontFamily: 'DMSans_300Light', fontSize: 12, lineHeight: 20, color: C.muted, maxWidth: 300, marginBottom: 16 },
  featuredCTA: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.text, textTransform: 'uppercase', borderBottomWidth: 1, borderBottomColor: C.text, paddingBottom: 2, alignSelf: 'flex-start' },

  curatedItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderBottomWidth: 1,
    borderBottomColor: C.hairline,
  },
  curatedImage: { width: 72, height: 90, flexShrink: 0 },
  curatedInfo: { flex: 1, paddingTop: 4 },
  curatedLabel: { fontFamily: 'DMSans_500Medium', fontSize: 8, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', marginBottom: 4 },
  curatedTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 18, lineHeight: 22, color: C.text, marginBottom: 6 },
  curatedMeta: { fontFamily: 'DMSans_300Light', fontSize: 11, lineHeight: 16, color: C.muted },
  curatedChevron: { paddingTop: 4, flexShrink: 0 },
});
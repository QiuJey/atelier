import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { C, IMAGES } from '../../constants/theme';
import { ArrowLeft, ArrowRight } from '../../components/TabIcons';
import Svg, { Path, Circle, Line } from 'react-native-svg';

const RELATED = [
  { id: 'r1', title: 'Mona Lisa\n(La Gioconda)', price: 'c. 1503–1519', image: IMAGES.fashion1 },
  { id: 'r2', title: 'The Sistine\nMadonna', price: 'c. 1512', image: IMAGES.fashion3 },
  { id: 'r3', title: 'Lady with\nan Ermine', price: 'c. 1489–1490', image: IMAGES.fashion2 },
];

export default function CollectionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const heroHeight = 464;

  return (
    <View style={{ flex: 1, backgroundColor: C.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero image */}
        <View style={{ height: heroHeight, position: 'relative' }}>
          <Image
            source={{ uri: IMAGES.fashion5 }}
            style={{ width, height: heroHeight }}
            contentFit="cover"
            contentPosition="top"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.22)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.08)']}
            locations={[0, 0.4, 1.0]}
            style={StyleSheet.absoluteFill}
          />

          {/* Status bar area */}
          <View style={[styles.heroNavRow, { top: insets.top + 10 }]}>
            <TouchableOpacity style={styles.floatBtn} onPress={() => router.back()}>
              <ArrowLeft color={C.white} size={18} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.floatBtn}>
              <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
                <Path d="M15 8L20 12L15 16" stroke={C.white} strokeWidth="1.3" strokeLinecap="square" strokeLinejoin="miter" />
                <Path d="M4 12H20" stroke={C.white} strokeWidth="1.3" strokeLinecap="square" />
                <Circle cx="5" cy="8" r="2" stroke={C.white} strokeWidth="1.1" />
                <Circle cx="5" cy="16" r="2" stroke={C.white} strokeWidth="1.1" />
                <Circle cx="19" cy="12" r="2" stroke={C.white} strokeWidth="1.1" />
              </Svg>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.houseName}>Sandro Botticelli</Text>
          <Text style={styles.pieceTitle}>La nascita di Venere{'\n'}<Text style={styles.pieceTitleItalic}>(Birth of Venus)</Text></Text>
          <Text style={styles.editionMeta}>c. 1484–1486 · Tempera on Canvas · 172.5 × 278.9 cm</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>Uffizi Gallery</Text>
            <Text style={styles.priceNote}>Florence, Italy</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.description}>
            Commissioned by the Medici family, this tempera on canvas is one of the most celebrated works of the Early Italian Renaissance. Venus emerges fully formed from the sea on a shell, driven ashore by Zephyrus and Aura. Her pose echoes the classical Venus Pudica, yet Botticelli imbues her with an otherworldly elegance — elongated proportions, golden cascading hair, and a gaze of serene melancholy that defies any singular interpretation.
          </Text>

          {/* More by this artist */}
          <Text style={styles.moreLabel}>More by this Artist</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -28 }} contentContainerStyle={{ paddingHorizontal: 28, gap: 10 }}>
            {RELATED.map((item) => (
              <TouchableOpacity key={item.id} style={{ width: 108 }}>
                <Image source={{ uri: item.image }} style={{ width: 108, height: 130, marginBottom: 8 }} contentFit="cover" />
                <Text style={styles.relatedTitle}>{item.title}</Text>
                <Text style={styles.relatedPrice}>{item.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Reserve CTA */}
          <TouchableOpacity style={styles.reserveBtn}>
            <Text style={styles.reserveBtnText}>Enquire About This Work</Text>
            <ArrowRight color={C.accent} size={16} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  heroNavRow: { position: 'absolute', left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  floatBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center', justifyContent: 'center',
  },
  content: { padding: 28 },
  houseName: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 12 },
  pieceTitle: { fontFamily: 'CormorantGaramond_300Light', fontSize: 32, lineHeight: 35, letterSpacing: -0.3, color: C.text, marginBottom: 14 },
  pieceTitleItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  editionMeta: { fontFamily: 'DMSans_300Light', fontSize: 11, color: C.muted, letterSpacing: 0.5, marginBottom: 20 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10, marginBottom: 22 },
  price: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 28, color: C.text, letterSpacing: 0.3 },
  priceNote: { fontFamily: 'DMSans_300Light', fontSize: 10, color: C.muted, letterSpacing: 1, textTransform: 'uppercase' },
  divider: { height: 1, backgroundColor: C.hairline, marginBottom: 22 },
  description: { fontFamily: 'DMSans_300Light', fontSize: 13, lineHeight: 22, color: C.muted, marginBottom: 28 },
  moreLabel: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.text, textTransform: 'uppercase', marginBottom: 14 },
  relatedTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 12, lineHeight: 16, color: C.text, marginBottom: 3 },
  relatedPrice: { fontFamily: 'DMSans_300Light', fontSize: 10, color: C.muted },
  reserveBtn: {
    width: '100%', height: 52, backgroundColor: C.text,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, marginTop: 28,
  },
  reserveBtnText: { fontFamily: 'DMSans_500Medium', fontSize: 11, letterSpacing: 3, color: C.background, textTransform: 'uppercase' },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../../constants/theme';
import { BookmarkIcon } from '../../components/TabIcons';
import Svg, { Line } from 'react-native-svg';

const SAVED_ITEMS = [
  { id: '1', house: 'Valentino', title: 'Silk Couture Gown', subtitle: 'in Ivory Duchess', price: '€ 8,450', image: IMAGES.fashion1 },
  { id: '2', house: 'Bottega Veneta', title: 'Intrecciato Cabat', subtitle: 'in Cervo Nappa', price: '€ 4,900', image: IMAGES.perfume },
  { id: '3', house: 'Christian Dior', title: 'Bar Jacket, Toile', subtitle: 'Haute Couture 2024', price: '€ 12,200', image: IMAGES.fashion3 },
  { id: '4', house: 'Hermès', title: 'Carré 90, Soie', subtitle: 'Jardins en Vol', price: '€ 440', image: IMAGES.handbag },
  { id: '5', house: 'Chanel', title: 'Le Suit Tweed', subtitle: 'Métiers d\'Art 2025', price: '€ 16,800', image: IMAGES.handbag2 },
  { id: '6', house: 'Loewe', title: 'Puzzle Bag, Grain', subtitle: 'in Clay Calfskin', price: '€ 2,650', image: IMAGES.fashion2 },
  { id: '7', house: 'Brunello Cucinelli', title: 'Cashmere Overcoat', subtitle: 'in Warm Taupe', price: '€ 6,100', image: IMAGES.handbag },
  { id: '8', house: 'The Row', title: 'Margaux Dress', subtitle: 'in Pale Ecru Silk', price: '€ 3,280', image: IMAGES.handbag2 },
];

export default function SavedScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      {/* Nav bar */}
      <View style={[styles.navBar, { paddingTop: insets.top + 8 }]}>
        <View style={{ width: 32 }} />
        <Text style={styles.navTitle}>Saved</Text>
        <TouchableOpacity style={styles.navIconBtn}>
          <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
            <Line x1="4" y1="7" x2="20" y2="7" stroke={C.text} strokeWidth="1.2" strokeLinecap="square" />
            <Line x1="7" y1="12" x2="17" y2="12" stroke={C.text} strokeWidth="1.2" strokeLinecap="square" />
            <Line x1="10" y1="17" x2="14" y2="17" stroke={C.text} strokeWidth="1.2" strokeLinecap="square" />
          </Svg>
        </TouchableOpacity>
      </View>
      <View style={styles.navBorder} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Your{'\n'}<Text style={styles.screenTitleItalic}>Curation</Text></Text>
          <Text style={styles.screenSubtitle}>8 Pieces Selected</Text>
        </View>
        <View style={styles.headerDivider} />

        {/* List */}
        {SAVED_ITEMS.map((item) => (
          <TouchableOpacity key={item.id} onPress={() => router.push(`/collection/${item.id}`)}>
            <View style={styles.listItem}>
              <Image source={{ uri: item.image }} style={styles.thumbnail} contentFit="cover" />
              <View style={styles.itemInfo}>
                <Text style={styles.itemHouse}>{item.house}</Text>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <View style={{ alignSelf: 'center', paddingLeft: 4 }}>
                <BookmarkIcon filled size={18} color={C.accent} />
              </View>
            </View>
            <View style={styles.itemDivider} />
          </TouchableOpacity>
        ))}
        <View style={{ height: 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 28, paddingBottom: 12 },
  navTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 18, letterSpacing: 1, color: C.text, textTransform: 'uppercase' },
  navIconBtn: { width: 32, alignItems: 'center', justifyContent: 'center' },
  navBorder: { height: 1, backgroundColor: C.hairline },
  screenHeader: { padding: 28, paddingBottom: 20 },
  screenTitle: { fontFamily: 'CormorantGaramond_300Light', fontSize: 46, lineHeight: 48, letterSpacing: -0.5, color: C.text, marginBottom: 10 },
  screenTitleItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  screenSubtitle: { fontFamily: 'DMSans_400Regular', fontSize: 11, letterSpacing: 3, color: C.muted, textTransform: 'uppercase' },
  headerDivider: { height: 1, backgroundColor: C.hairline, marginHorizontal: 28 },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 18, paddingHorizontal: 28, gap: 18 },
  thumbnail: { width: 80, height: 80, flexShrink: 0 },
  itemInfo: { flex: 1, minWidth: 0 },
  itemHouse: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 6 },
  itemTitle: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 18, lineHeight: 22, color: C.text, marginBottom: 2 },
  itemSubtitle: { fontFamily: 'CormorantGaramond_300Light_Italic', fontSize: 16, color: C.muted, marginBottom: 7 },
  itemPrice: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: C.text, letterSpacing: 0.5 },
  itemDivider: { height: 1, backgroundColor: C.hairline, marginHorizontal: 28 },
});
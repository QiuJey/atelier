import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../../constants/theme';
import { ArrowLeft, BookmarkIcon } from '../../components/TabIcons';

const ARCHIVE = [
  IMAGES.fashion1, IMAGES.fashion3, IMAGES.fashion2,
  IMAGES.fashion4, IMAGES.fashion5, IMAGES.hero,
];

export default function ArtistProfileScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const portraitHeight = 480;
  const cellSize = (width - 6) / 3;

  return (
    <View style={{ flex: 1, backgroundColor: C.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Portrait */}
        <View style={{ height: portraitHeight, position: 'relative' }}>
          <Image
            source={{ uri: IMAGES.designer }}
            style={{ width, height: portraitHeight }}
            contentFit="cover"
            contentPosition="top"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'transparent']}
            locations={[0, 1.0]}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120 }}
          />
          <LinearGradient
            colors={['transparent', 'rgba(14,14,14,0.18)']}
            locations={[0, 1.0]}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 }}
          />

          <View style={[styles.portraitNavRow, { top: insets.top + 10 }]}>
            <TouchableOpacity style={styles.floatBtnSquare} onPress={() => router.back()}>
              <ArrowLeft color={C.white} size={18} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.floatBtnSquare}>
              <BookmarkIcon filled={false} size={16} color={C.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Identity */}
        <View style={styles.identityBlock}>
          <Text style={styles.houseName}>Raffaello Sanzio da Urbino · 1483–1520</Text>
          <Text style={styles.designerName}>Raffaello{'\n'}<Text style={styles.designerNameItalic}>Sanzio</Text></Text>
          <Text style={styles.bio}>Born in Urbino and trained under Pietro Perugino, Raphael arrived in Florence where the works of Leonardo and Michelangelo transformed his vision. He mastered harmony, clarity, and grace with unparalleled facility — producing in 37 years a body of work that defined the High Renaissance ideal of beauty for five centuries.</Text>
        </View>

        <View style={styles.rule} />

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { value: '312', label: 'Known Works' },
            { value: '11', label: 'Commissions' },
            { value: '1483', label: 'Born' },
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

        {/* Archive */}
        <View style={styles.archiveSection}>
          <View style={styles.archiveHeader}>
            <Text style={styles.archiveTitle}>The Archive</Text>
            <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
          </View>
          <View style={styles.archiveGrid}>
            {ARCHIVE.map((img, i) => (
              <TouchableOpacity key={i} onPress={() => router.push('/collection/archive-' + i)}>
                <Image source={{ uri: img }} style={{ width: cellSize, height: cellSize * 1.5 }} contentFit="cover" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  portraitNavRow: { position: 'absolute', left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  floatBtnSquare: {
    width: 36, height: 36,
    backgroundColor: 'rgba(250,249,246,0.15)',
    borderWidth: 1, borderColor: 'rgba(250,249,246,0.25)',
    alignItems: 'center', justifyContent: 'center',
  },
  identityBlock: { padding: 28, paddingBottom: 0 },
  houseName: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 10 },
  designerName: { fontFamily: 'CormorantGaramond_300Light', fontSize: 40, lineHeight: 44, letterSpacing: -0.4, color: C.text, marginBottom: 20 },
  designerNameItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  bio: { fontFamily: 'DMSans_300Light', fontSize: 13, lineHeight: 22, color: C.muted, marginBottom: 28 },
  rule: { height: 1, backgroundColor: C.hairline, marginHorizontal: 28 },
  statsRow: { flexDirection: 'row', alignItems: 'stretch', paddingHorizontal: 28, paddingVertical: 22 },
  stat: { flex: 1, alignItems: 'center', gap: 5 },
  statValue: { fontFamily: 'CormorantGaramond_300Light', fontSize: 28, lineHeight: 28, color: C.text, letterSpacing: -0.3 },
  statLabel: { fontFamily: 'DMSans_500Medium', fontSize: 8.5, letterSpacing: 3, color: C.muted, textTransform: 'uppercase' },
  statDivider: { width: 1, backgroundColor: C.hairline, marginVertical: 4 },
  archiveSection: { padding: 28 },
  archiveHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 },
  archiveTitle: { fontFamily: 'CormorantGaramond_300Light', fontSize: 22, color: C.text, letterSpacing: 0.3 },
  viewAll: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.accent, textTransform: 'uppercase' },
  archiveGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../constants/theme';

export default function WelcomeScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: IMAGES.hero }}
        style={[styles.bgImage, { width, height }]}
        contentFit="cover"
        contentPosition="top"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.08)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0.72)', 'rgba(0,0,0,0.91)', 'rgba(0,0,0,0.97)']}
        locations={[0, 0.25, 0.42, 0.60, 0.78, 1.0]}
        style={styles.gradient}
      />

      {/* Wordmark area */}
      <View style={styles.wordmarkContainer}>
        <View style={styles.ruleTop} />
        <Text style={styles.wordmark}>ATELIER</Text>
        <View style={styles.ruleBottom} />
        <Text style={styles.tagline}>Where great art finds its devoted eye.</Text>
      </View>

      {/* Bottom CTAs */}
      <View style={[styles.bottomArea, { paddingBottom: Math.max(insets.bottom, 32) }]}>
        <TouchableOpacity style={styles.enterButton} onPress={() => router.push('/onboarding')}>
          <Text style={styles.enterButtonText}>Enter</Text>
        </TouchableOpacity>
        <View style={styles.signinRow}>
          <Text style={styles.signinPrompt}>Already a member? </Text>
          <TouchableOpacity onPress={() => router.push('/sign-in')}>
            <Text style={styles.signinLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  bgImage: { position: 'absolute', top: 0, left: 0 },
  gradient: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  wordmarkContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  ruleTop: { width: 32, height: 1, backgroundColor: 'rgba(255,255,255,0.45)', marginBottom: 22 },
  wordmark: {
    fontFamily: 'CormorantGaramond_300Light',
    fontSize: 38,
    color: '#FFFFFF',
    letterSpacing: 20,
    textAlign: 'center',
  },
  ruleBottom: { width: 32, height: 1, backgroundColor: 'rgba(255,255,255,0.45)', marginTop: 22, marginBottom: 28 },
  tagline: {
    fontFamily: 'CormorantGaramond_300Light_Italic',
    fontSize: 15,
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: 1,
    textAlign: 'center',
  },
  bottomArea: {
    paddingHorizontal: 44,
    gap: 24,
    alignItems: 'center',
  },
  enterButton: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  enterButtonText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: '#FFFFFF',
    letterSpacing: 5,
    textTransform: 'uppercase',
  },
  signinRow: { flexDirection: 'row', alignItems: 'center' },
  signinPrompt: {
    fontFamily: 'DMSans_300Light',
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
  },
  signinLink: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.75)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.35)',
    paddingBottom: 1,
  },
});
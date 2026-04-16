import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, IMAGES } from '../constants/theme';
import { ArrowRight } from '../components/TabIcons';
import Svg, { Path } from 'react-native-svg';

const STEPS = [
  {
    image: IMAGES.fashion1,
    eyebrow: 'Atelier',
    headline: 'Discover Works\nof Eternal\nBeauty',
    headlineItalic: false,
    body: 'A curated world of Renaissance masterworks — paintings, frescoes, and sculptures assembled for those who seek the extraordinary in art.',
    step: '01 — 03',
  },
  {
    image: IMAGES.fashion4,
    eyebrow: 'Curation',
    headline: 'A Collection\nAs Singular\nAs You',
    headlineItalic: true,
    body: 'Our curators study your aesthetic across periods, schools, and techniques — then surface rare masterworks and archival studies chosen only for you. No algorithms. Pure connoisseurship.',
    step: '02 — 03',
  },
  {
    image: IMAGES.fashion3,
    eyebrow: 'Your World Awaits',
    headline: 'Behold the\nExtraordinary',
    headlineItalic: false,
    body: 'Access curated collections from the world\'s most celebrated Renaissance masters — Leonardo, Raphael, Michelangelo, Botticelli — all in one considered space.',
    step: '03 — 03',
    isFinal: true,
  },
];

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const step = STEPS[currentStep];
  const imageHeight = height * 0.62;

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/(tabs)');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      {/* Hero image */}
      <View style={{ width, height: imageHeight, overflow: 'hidden', flexShrink: 0 }}>
        <Image
          source={{ uri: step.image }}
          style={{ width, height: imageHeight }}
          contentFit="cover"
          contentPosition="top"
          transition={400}
        />
        <LinearGradient
          colors={['transparent', `${C.background}AA`, C.background]}
          locations={[0.6, 0.8, 1.0]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        {/* Skip */}
        <TouchableOpacity
          style={[styles.skipBtn, { top: insets.top + 12 }]}
          onPress={() => router.push('/(tabs)')}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.eyebrow}>{step.eyebrow}</Text>
        <Text style={[styles.headline, step.headlineItalic && styles.headlineItalic]}>
          {step.headline}
        </Text>
        <Text style={styles.body}>{step.body}</Text>

        {/* Nav row */}
        <View style={styles.navRow}>
          <View style={styles.progressDots}>
            {STEPS.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === currentStep ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
            <Text style={styles.stepLabel}>{step.step}</Text>
          </View>

          {step.isFinal ? (
            <View style={styles.finalCtaGroup}>
              <TouchableOpacity style={styles.beginBtn} onPress={() => router.replace('/(tabs)')}>
                <Text style={styles.beginBtnText}>Begin Your Journey</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('/sign-in')}>
                <Text style={styles.signinLink}>Already a member? <Text style={styles.signinLinkUnder}>Sign in</Text></Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.forwardBtn} onPress={handleNext}>
              <View style={styles.forwardBtnInner}>
                <ArrowRight color={C.accent} size={18} />
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  skipBtn: { position: 'absolute', right: 28 },
  skipText: { fontFamily: 'DMSans_400Regular', fontSize: 11, letterSpacing: 2, color: 'rgba(250,249,246,0.8)', textTransform: 'uppercase' },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 28 },
  eyebrow: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 4, color: C.accent, textTransform: 'uppercase', marginBottom: 14 },
  headline: { fontFamily: 'CormorantGaramond_300Light', fontSize: 36, lineHeight: 40, letterSpacing: -0.3, color: C.text, marginBottom: 18 },
  headlineItalic: { fontFamily: 'CormorantGaramond_300Light_Italic' },
  body: { fontFamily: 'DMSans_300Light', fontSize: 13, lineHeight: 22, color: C.muted, marginBottom: 0, maxWidth: 290 },
  navRow: { marginTop: 'auto', paddingBottom: 24 },
  progressDots: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  dot: { height: 2 },
  dotActive: { width: 20, backgroundColor: C.accent },
  dotInactive: { width: 8, backgroundColor: C.hairline },
  stepLabel: { fontFamily: 'DMSans_400Regular', fontSize: 9, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', marginLeft: 8 },
  forwardBtn: { alignSelf: 'flex-end', marginTop: -52 },
  forwardBtnInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: C.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finalCtaGroup: { gap: 20, alignItems: 'center' },
  beginBtn: {
    width: '100%',
    height: 52,
    borderRadius: 9999,
    backgroundColor: C.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  beginBtnText: { fontFamily: 'DMSans_500Medium', fontSize: 11, letterSpacing: 3, color: C.background, textTransform: 'uppercase' },
  signinLink: { fontFamily: 'DMSans_300Light', fontSize: 12, color: C.muted },
  signinLinkUnder: { fontFamily: 'DMSans_500Medium', color: C.text, textDecorationLine: 'underline' },
});
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../constants/theme';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: C.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Wordmark */}
        <View style={styles.wordmarkSection}>
          <Text style={styles.wordmark}>ATELIER</Text>
          <View style={styles.wordmarkRule} />
        </View>

        {/* Welcome heading */}
        <View style={styles.headingSection}>
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.subheading}>Sign in to continue your curation.</Text>
        </View>

        {/* Inputs */}
        <View style={styles.inputsSection}>
          <View style={styles.fieldWrapper}>
            <Text style={styles.fieldLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor={C.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          <View style={styles.fieldWrapper}>
            <Text style={styles.fieldLabel}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor={C.muted}
              secureTextEntry
            />
          </View>
          <View style={styles.forgotRow}>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign In button */}
        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>

        {/* Or divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social buttons */}
        <View style={styles.socialSection}>
          <TouchableOpacity style={styles.appleButton}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="#FAF9F6" />
            </Svg>
            <Text style={styles.appleButtonText}>Continue with Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.googleButton}>
            <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
              <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </Svg>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
        </View>

        {/* Create account */}
        <View style={styles.createAccountRow}>
          <Text style={styles.createAccountPrefix}>New to Atelier? </Text>
          <TouchableOpacity onPress={() => router.push('/onboarding')}>
            <Text style={styles.createAccountLink}>Create account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 28 },
  wordmarkSection: { alignItems: 'center', paddingTop: 44 },
  wordmark: { fontFamily: 'CormorantGaramond_400Regular', fontSize: 13, letterSpacing: 6, color: C.text },
  wordmarkRule: { width: '100%', height: 1, backgroundColor: C.hairline, marginTop: 14 },
  headingSection: { paddingTop: 48 },
  heading: { fontFamily: 'CormorantGaramond_300Light_Italic', fontSize: 38, letterSpacing: -0.3, lineHeight: 42, color: C.text },
  subheading: { fontFamily: 'DMSans_300Light', fontSize: 12, color: C.muted, marginTop: 10, lineHeight: 18 },
  inputsSection: { paddingTop: 44 },
  fieldWrapper: { marginBottom: 32 },
  fieldLabel: { fontFamily: 'DMSans_500Medium', fontSize: 9, letterSpacing: 3, color: C.muted, textTransform: 'uppercase', marginBottom: 12 },
  input: {
    fontFamily: 'DMSans_300Light',
    fontSize: 15,
    color: C.text,
    borderBottomWidth: 1,
    borderBottomColor: C.hairline,
    paddingBottom: 12,
    backgroundColor: 'transparent',
  },
  forgotRow: { alignItems: 'flex-end' },
  forgotText: { fontFamily: 'DMSans_300Light', fontSize: 11, color: C.muted },
  signInButton: {
    width: '100%',
    backgroundColor: C.text,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 36,
  },
  signInButtonText: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 4, color: C.background, textTransform: 'uppercase' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingTop: 32 },
  dividerLine: { flex: 1, height: 1, backgroundColor: C.hairline },
  dividerText: { fontFamily: 'DMSans_300Light', fontSize: 10, color: C.muted, letterSpacing: 2 },
  socialSection: { paddingTop: 24, gap: 14 },
  appleButton: {
    width: '100%',
    height: 52,
    backgroundColor: C.text,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  appleButtonText: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 3, color: C.background, textTransform: 'uppercase' },
  googleButton: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: C.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleButtonText: { fontFamily: 'DMSans_500Medium', fontSize: 10, letterSpacing: 3, color: C.text, textTransform: 'uppercase' },
  createAccountRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingTop: 36 },
  createAccountPrefix: { fontFamily: 'DMSans_300Light', fontSize: 12, color: C.muted },
  createAccountLink: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: C.text, textDecorationLine: 'underline' },
});
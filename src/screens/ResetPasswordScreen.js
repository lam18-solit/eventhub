import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const ResetPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.content}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>
          Please enter your email address to request a password reset
        </Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={22} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input}
            placeholder="abc@email.com"
            placeholderTextColor={colors.grey}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity style={styles.sendBtn} activeOpacity={0.85} onPress={() => navigation.navigate('Verification')}>
          <LinearGradient colors={[colors.primary, '#8B9DFF']} style={styles.sendGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={styles.sendText}>SEND</Text>
            <View style={styles.sendIcon}>
              <Ionicons name="arrow-forward" size={20} color={colors.primary} />
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 56 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontWeight: '700', color: colors.dark, marginBottom: 12 },
  subtitle: { fontSize: 15, color: colors.grey, lineHeight: 22, marginBottom: 36 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 14, paddingHorizontal: 16, marginBottom: 32, height: 56 },
  input: { flex: 1, fontSize: 16, color: colors.dark },
  sendBtn: { borderRadius: 18, overflow: 'hidden', shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 15, elevation: 10 },
  sendGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 24 },
  sendText: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1.2 },
  sendIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});

export default ResetPasswordScreen;

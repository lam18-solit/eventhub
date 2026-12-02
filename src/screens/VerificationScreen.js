import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const VerificationScreen = ({ navigation, route }) => {
  const [code, setCode] = useState(['', '', '', '']);
  const inputs = useRef([]);
  const phoneNumber = route?.params?.phoneNumber || '+1-202-555-0159';

  const handleChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    if (text && index < 3) inputs.current[index + 1]?.focus();
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    navigation.replace('SignIn');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.content}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.title}>Verification</Text>
        <Text style={styles.subtitle}>
          We've send you the verification code on{' '}
          <Text style={{ color: colors.dark, fontWeight: '600' }}>{phoneNumber}</Text>
        </Text>

        <View style={styles.codeRow}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={[styles.codeInput, digit ? styles.codeInputFilled : null]}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              selectTextOnFocus
            />
          ))}
        </View>

        <TouchableOpacity>
          <Text style={styles.resendText}>
            The resend code in{' '}
            <Text style={{ color: colors.primary, fontWeight: '600' }}>0:53</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
          <LinearGradient colors={[colors.primary, '#8B9DFF']} style={styles.continueGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={styles.continueText}>CONTINUE</Text>
            <View style={styles.continueBtnIcon}>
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
  subtitle: { fontSize: 15, color: colors.grey, lineHeight: 22, marginBottom: 48 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  codeInput: {
    width: 68, height: 68, borderRadius: 16, borderWidth: 1.5, borderColor: '#E4DFDF',
    fontSize: 28, fontWeight: '700', color: colors.dark, textAlign: 'center', backgroundColor: '#F9F9FF',
  },
  codeInputFilled: { borderColor: colors.primary, backgroundColor: colors.white },
  resendText: { fontSize: 15, color: colors.grey, textAlign: 'center', marginBottom: 48 },
  continueBtn: { borderRadius: 18, overflow: 'hidden', shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 15, elevation: 10 },
  continueGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 24 },
  continueText: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1.2 },
  continueBtnIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});

export default VerificationScreen;

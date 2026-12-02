import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  StatusBar, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import CustomButton from '../components/CustomButton';
import SocialButton from '../components/SocialButton';
import { useAuth } from '../context/AppContext';

const SignUpScreen = ({ navigation }) => {
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng điền đầy đủ tất cả các trường.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Email không hợp lệ', 'Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Mật khẩu quá ngắn', 'Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Mật khẩu không khớp', 'Mật khẩu xác nhận không trùng nhau.');
      return;
    }

    setLoading(true);
    const result = await register(fullName.trim(), email.trim(), password);
    setLoading(false);

    if (result.success) {
      navigation.navigate('Verification', { email: email.trim() });
    } else {
      Alert.alert('Đăng ký thất bại', result.message);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Create Account</Text>
        <Text style={styles.subHeader}>Sign up to get started today!</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={22} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input} placeholder="Full name" placeholderTextColor={colors.grey}
            value={fullName} onChangeText={setFullName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={22} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input} placeholder="abc@email.com" placeholderTextColor={colors.grey}
            value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input} placeholder="Password (min 6 chars)" placeholderTextColor={colors.grey}
            value={password} onChangeText={setPassword} secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color={colors.grey} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput
            style={styles.input} placeholder="Confirm password" placeholderTextColor={colors.grey}
            value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showConfirm}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
            <Ionicons name={showConfirm ? 'eye-outline' : 'eye-off-outline'} size={22} color={colors.grey} />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20, marginBottom: 28 }} />
        ) : (
          <CustomButton title="SIGN UP" onPress={handleSignUp} icon="arrow-forward" style={{ marginTop: 20, marginBottom: 28 }} />
        )}

        <Text style={styles.orText}>OR</Text>
        <SocialButton title="Continue with Google" icon="google" onPress={() => {}} />
        <SocialButton title="Continue with Facebook" icon="facebook" onPress={() => {}} />

        <View style={styles.bottomRow}>
          <Text style={{ fontSize: 15, color: colors.dark }}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={{ fontSize: 15, color: colors.primary, fontWeight: '600' }}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  scroll: { paddingHorizontal: 28, paddingTop: 70, paddingBottom: 40 },
  header: { fontSize: 28, fontWeight: '700', color: colors.dark, marginBottom: 6 },
  subHeader: { fontSize: 15, color: colors.grey, marginBottom: 28 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg,
    borderRadius: 14, paddingHorizontal: 16, marginBottom: 18, height: 56,
  },
  input: { flex: 1, fontSize: 16, color: colors.dark },
  orText: { textAlign: 'center', fontSize: 16, color: colors.grey, marginBottom: 20, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});

export default SignUpScreen;

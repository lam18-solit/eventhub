import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  Switch, StatusBar, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import CustomButton from '../components/CustomButton';
import SocialButton from '../components/SocialButton';
import { useAuth } from '../context/AppContext';

const SignInScreen = ({ navigation }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập email và mật khẩu.');
      return;
    }

    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);

    if (!result.success) {
      Alert.alert('Đăng nhập thất bại', result.message);
    }
    // On success, AppNavigator automatically switches to AppStack via user context change
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Welcome Back!</Text>
        <Text style={styles.subHeader}>Sign in to continue</Text>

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
            style={styles.input} placeholder="Your password" placeholderTextColor={colors.grey}
            value={password} onChangeText={setPassword} secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color={colors.grey} />
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Switch
              value={remember} onValueChange={setRemember}
              trackColor={{ false: colors.lightGrey, true: colors.primary }}
              thumbColor={colors.white}
            />
            <Text style={{ marginLeft: 8, fontSize: 14, color: colors.dark }}>Remember Me</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={{ fontSize: 14, color: colors.dark }}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20, marginBottom: 28 }} />
        ) : (
          <CustomButton title="SIGN IN" onPress={handleSignIn} icon="arrow-forward" style={{ marginTop: 20, marginBottom: 28 }} />
        )}

        <Text style={styles.orText}>OR</Text>
        <SocialButton title="Login with Google" icon="google" onPress={() => {}} />
        <SocialButton title="Login with Facebook" icon="facebook" onPress={() => {}} />

        <View style={styles.bottomRow}>
          <Text style={{ fontSize: 15, color: colors.dark }}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={{ fontSize: 15, color: colors.primary, fontWeight: '600' }}>Sign up</Text>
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  orText: { textAlign: 'center', fontSize: 16, color: colors.grey, marginBottom: 20, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});

export default SignInScreen;

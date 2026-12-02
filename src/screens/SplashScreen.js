import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useAuth } from '../context/AppContext';

const SplashScreen = ({ navigation }) => {
  const { authLoading, user } = useAuth();

  useEffect(() => {
    // Wait for session restoration, then navigate based on auth state.
    // AppNavigator already handles the routing based on user state,
    // so we just need to transition away from Splash to Onboarding
    // if not logged in (the AppNavigator will show AppStack if user exists).
    const timer = setTimeout(() => {
      if (!authLoading && !user) {
        navigation.replace('Onboarding');
      }
      // If user exists, AppNavigator already switched to AppStack.
    }, 2500);
    return () => clearTimeout(timer);
  }, [authLoading, user]);

  return (
    <LinearGradient colors={['#5669FF', '#8B9DFF']} style={styles.container} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <View style={styles.logoBox}>
        <View style={styles.logoCircle}>
          <Ionicons name="calendar" size={48} color={colors.primary} />
        </View>
        <Text style={styles.logoText}>
          <Text style={{ color: colors.white }}>Event</Text>
          <Text style={{ color: '#29D697' }}>Hub</Text>
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoBox: { alignItems: 'center' },
  logoCircle: {
    width: 100, height: 100, borderRadius: 30, backgroundColor: colors.white,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10,
  },
  logoText: { fontSize: 36, fontWeight: '800', letterSpacing: 1 },
});

export default SplashScreen;

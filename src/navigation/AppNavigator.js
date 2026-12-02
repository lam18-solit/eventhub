import React from 'react';
import { View, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import colors from '../constants/colors';
import { useAuth } from '../context/AppContext';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import VerificationScreen from '../screens/VerificationScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import HomeScreen from '../screens/HomeScreen';
import EventDetailsScreen from '../screens/EventDetailsScreen';
import MapScreen from '../screens/MapScreen';
import EventsScreen from '../screens/EventsScreen';
import AddEventScreen from '../screens/AddEventScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SearchScreen from '../screens/SearchScreen';
import FilterScreen from '../screens/FilterScreen';
import NotificationScreen from '../screens/NotificationScreen';
import OrganizerProfileScreen from '../screens/OrganizerProfileScreen';
import InviteFriendScreen from '../screens/InviteFriendScreen';
import ShareScreen from '../screens/ShareScreen';
import EditProfileScreen from '../screens/EditProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AddButton = ({ onPress }) => (
  <TouchableOpacity style={styles.addButton} onPress={onPress} activeOpacity={0.85}>
    <View style={styles.addButtonInner}>
      <Ionicons name="add" size={30} color={colors.white} />
    </View>
  </TouchableOpacity>
);

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarShowLabel: true,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.grey,
      tabBarLabelStyle: { fontSize: 11, fontWeight: '500', marginBottom: Platform.OS === 'ios' ? 0 : 8 },
      tabBarStyle: {
        position: 'absolute', height: Platform.OS === 'ios' ? 88 : 70, backgroundColor: colors.white,
        borderTopWidth: 0, shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08, shadowRadius: 12, elevation: 15,
        borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 8,
      },
      tabBarIcon: ({ color, focused }) => {
        let iconName;
        if (route.name === 'Explore') iconName = focused ? 'compass' : 'compass-outline';
        else if (route.name === 'Events') iconName = focused ? 'calendar' : 'calendar-outline';
        else if (route.name === 'AddEvent') iconName = 'add';
        else if (route.name === 'Map') iconName = focused ? 'map' : 'map-outline';
        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
        return <Ionicons name={iconName} size={24} color={color} />;
      },
    })}
  >
    <Tab.Screen name="Explore" component={HomeScreen} />
    <Tab.Screen name="Events" component={EventsScreen} />
    <Tab.Screen name="AddEvent" component={AddEventScreen} options={{ tabBarLabel: '', tabBarButton: (props) => <AddButton {...props} /> }} />
    <Tab.Screen name="Map" component={MapScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

// Auth stack – only accessible when NOT logged in
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="Verification" component={VerificationScreen} />
    <Stack.Screen name="SignIn" component={SignInScreen} />
    <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
  </Stack.Navigator>
);

// App stack – only accessible when logged in
const AppStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Main" component={TabNavigator} />
    <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
    <Stack.Screen name="Search" component={SearchScreen} />
    <Stack.Screen name="Filter" component={FilterScreen} options={{ presentation: 'modal' }} />
    <Stack.Screen name="Notification" component={NotificationScreen} />
    <Stack.Screen name="OrganizerProfile" component={OrganizerProfileScreen} />
    <Stack.Screen name="InviteFriend" component={InviteFriendScreen} />
    <Stack.Screen name="Share" component={ShareScreen} options={{ presentation: 'modal' }} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  addButton: { top: -20, justifyContent: 'center', alignItems: 'center' },
  addButtonInner: {
    width: 58, height: 58, borderRadius: 29, backgroundColor: colors.primary,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 10,
  },
});

export default AppNavigator;

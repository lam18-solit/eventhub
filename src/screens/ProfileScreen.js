import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useAuth } from '../context/AppContext';

const interests = [
  { name: 'Games Online', color: '#EE544A' },
  { name: 'Concert', color: '#F59762' },
  { name: 'Music', color: '#29D697' },
  { name: 'Art', color: '#46CDFB' },
  { name: 'Movie', color: '#6B7AED' },
  { name: 'Others', color: '#39D1F2' },
];

const ProfileScreen = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={colors.primary} />
          </View>
          <Text style={styles.userName}>{user?.fullName || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>350</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>346</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
        </View>

        <View style={styles.editBtnContainer}>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate('EditProfile')}
            activeOpacity={0.8}
          >
            <Ionicons name="create-outline" size={16} color={colors.primary} style={{ marginRight: 6 }} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>
            {user?.about || 'Tap Edit Profile to add a bio.'}{' '}
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>Interest</Text>
            <TouchableOpacity style={styles.changeBtn} activeOpacity={0.7}>
              <Ionicons name="pencil" size={12} color={colors.primary} style={{ marginRight: 4 }} />
              <Text style={styles.changeBtnText}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.interestsRow}>
            {interests.map((item, idx) => (
              <View key={idx} style={[styles.interestChip, { backgroundColor: item.color }]}>
                <Text style={styles.interestText}>{item.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 10 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  avatarSection: { alignItems: 'center', marginTop: 12, marginBottom: 16 },
  avatar: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(86,105,255,0.1)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 3, borderColor: colors.primary,
  },
  userName: { fontSize: 24, fontWeight: '700', color: colors.dark },
  userEmail: { fontSize: 14, color: colors.grey, marginTop: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', width: 200, marginBottom: 16 },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, height: 30, backgroundColor: '#E4DFDF' },
  statNum: { fontSize: 18, fontWeight: '700', color: colors.dark },
  statLabel: { fontSize: 12, color: colors.grey, marginTop: 2 },
  editBtnContainer: { alignItems: 'center', marginBottom: 24 },
  editBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 8, borderWidth: 1.5, borderColor: colors.primary, paddingHorizontal: 20, paddingVertical: 10 },
  editBtnText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.dark },
  aboutText: { fontSize: 16, color: colors.grey, lineHeight: 24, marginTop: 10 },
  interestHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  changeBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EEF0FF', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  changeBtnText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  interestsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  interestChip: { borderRadius: 16, paddingHorizontal: 16, paddingVertical: 8 },
  interestText: { fontSize: 14, fontWeight: '600', color: colors.white },
});

export default ProfileScreen;

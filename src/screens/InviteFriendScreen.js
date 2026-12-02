import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, FlatList, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const friendsList = [
  { id: 1, name: 'Alex Lee', handle: 'Los Angeles, US', color: '#5669FF' },
  { id: 2, name: 'Mia Chen', handle: 'New York, US', color: '#FF5648' },
  { id: 3, name: 'David Kim', handle: 'Dallas, US', color: '#29D697' },
  { id: 4, name: 'Sara Wilson', handle: 'Brooklyn, US', color: '#F59E0B' },
  { id: 5, name: 'Michael Sayers', handle: 'Chicago, US', color: '#7B61FF' },
  { id: 6, name: 'Jessica Kingsley', handle: 'Houston, US', color: '#46CDFB' },
];

const InviteFriendScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [invitedIds, setInvitedIds] = useState([]);

  const toggleInvite = (id) => {
    setInvitedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filtered = friendsList.filter(f =>
    f.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Invite Friend</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={colors.dark} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.grey} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor={colors.grey}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isInvited = invitedIds.includes(item.id);
          return (
            <View style={styles.friendCard}>
              <View style={[styles.friendAvatar, { backgroundColor: item.color + '15' }]}>
                <Ionicons name="person" size={22} color={item.color} />
              </View>
              <View style={styles.friendInfo}>
                <Text style={styles.friendName}>{item.name}</Text>
                <Text style={styles.friendHandle}>{item.handle}</Text>
              </View>
              <TouchableOpacity
                style={[styles.inviteBtn, isInvited && styles.inviteBtnActive]}
                onPress={() => toggleInvite(item.id)}
              >
                <Text style={[styles.inviteText, isInvited && styles.inviteTextActive]}>
                  {isInvited ? 'Invited' : 'Invite'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />

      {invitedIds.length > 0 && (
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.inviteAllBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Text style={styles.inviteAllText}>INVITE ({invitedIds.length})</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, paddingHorizontal: 16, marginHorizontal: 24, marginBottom: 10, height: 48 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: colors.dark },
  friendCard: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12 },
  friendAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  friendInfo: { flex: 1, marginLeft: 14 },
  friendName: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 2 },
  friendHandle: { fontSize: 13, color: colors.grey },
  inviteBtn: { borderRadius: 8, borderWidth: 1.5, borderColor: colors.primary, paddingHorizontal: 20, paddingVertical: 8 },
  inviteBtnActive: { backgroundColor: colors.primary },
  inviteText: { fontSize: 13, fontWeight: '600', color: colors.primary },
  inviteTextActive: { color: colors.white },
  bottomBar: { paddingHorizontal: 24, paddingBottom: 36, paddingTop: 14, backgroundColor: colors.white },
  inviteAllBtn: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 16, alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  inviteAllText: { color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1 },
});

export default InviteFriendScreen;

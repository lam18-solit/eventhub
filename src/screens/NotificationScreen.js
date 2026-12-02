import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const initialNotifications = [
  { id: 1, name: 'David Silbia', action: 'Invite you to join', event: 'International Band Music Concert', time: 'Just now', icon: 'person', color: '#5669FF', hasActions: true },
  { id: 2, name: 'Adnan Safi', action: 'Started following you', event: '', time: '5 min ago', icon: 'person-add', color: '#29D697', hasActions: false },
  { id: 3, name: 'Joan Baker', action: 'Invite you to join', event: "Jo Malone London's Mother's Day", time: '20 min ago', icon: 'person', color: '#F59E0B', hasActions: true },
  { id: 4, name: 'Ronald C. Kinney', action: 'Like your event', event: 'Gala Music Festival', time: '1 hr ago', icon: 'heart', color: '#FF5648', hasActions: false },
  { id: 5, name: 'Clara Tolson', action: 'Join your event', event: 'International Art Exhibition', time: '9 hr ago', icon: 'calendar', color: '#46CDFB', hasActions: false },
  { id: 6, name: 'Eric & Priscilla', action: 'Started following you', event: '', time: '9 hr ago', icon: 'person-add', color: '#7B61FF', hasActions: false },
];

const NotificationScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.notifCard}>
      <View style={[styles.notifIcon, { backgroundColor: item.color + '15' }]}>
        <Ionicons name={item.icon} size={22} color={item.color} />
      </View>
      <View style={styles.notifContent}>
        <Text style={styles.notifText}>
          <Text style={{ fontWeight: '700' }}>{item.name}</Text>
          {' '}{item.action}{item.event ? ' ' : ''}
          {item.event ? <Text style={{ fontWeight: '600' }}>{item.event}</Text> : null}
        </Text>
        <Text style={styles.notifTime}>{item.time}</Text>
        {item.hasActions && (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.rejectBtn} onPress={() => removeNotification(item.id)}>
              <Text style={styles.rejectText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acceptBtn} onPress={() => removeNotification(item.id)}>
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <TouchableOpacity style={styles.moreBtn} onPress={() => removeNotification(item.id)}>
        <Ionicons name="close" size={16} color={colors.grey} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.dark} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons name="notifications-off-outline" size={64} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Notifications!</Text>
            <Text style={styles.emptySubtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  notifCard: { flexDirection: 'row', paddingHorizontal: 24, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F4F4F4' },
  notifIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  notifContent: { flex: 1 },
  notifText: { fontSize: 14, color: colors.dark, lineHeight: 20, marginBottom: 4 },
  notifTime: { fontSize: 12, color: colors.grey },
  actionRow: { flexDirection: 'row', marginTop: 10 },
  rejectBtn: { borderRadius: 8, borderWidth: 1.5, borderColor: '#E4DFDF', paddingHorizontal: 20, paddingVertical: 6, marginRight: 10 },
  rejectText: { fontSize: 13, fontWeight: '600', color: colors.grey },
  acceptBtn: { borderRadius: 8, backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 6 },
  acceptText: { fontSize: 13, fontWeight: '600', color: colors.white },
  moreBtn: { paddingTop: 4 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingTop: 120, paddingHorizontal: 40 },
  emptyIcon: { width: 120, height: 120, borderRadius: 40, backgroundColor: 'rgba(86,105,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  emptyTitle: { fontSize: 22, fontWeight: '700', color: colors.dark, marginBottom: 12 },
  emptySubtitle: { fontSize: 15, color: colors.grey, textAlign: 'center', lineHeight: 22 },
});

export default NotificationScreen;

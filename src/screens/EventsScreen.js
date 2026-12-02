import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useEvents } from '../context/AppContext';

const EventsScreen = ({ navigation }) => {
  const { events, toggleBookmark, isBookmarked } = useEvents();
  const [activeTab, setActiveTab] = useState('UPCOMING');

  const now = Date.now();
  const upcomingEvents = events.filter(e => !e._pastEvent);
  const pastEvents = events.filter(e => e._pastEvent);
  const displayEvents = activeTab === 'UPCOMING' ? upcomingEvents : pastEvents;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Events</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search" size={22} color={colors.dark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="ellipsis-horizontal" size={22} color={colors.dark} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tabRow}>
        {['UPCOMING', 'PAST EVENTS'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {displayEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="calendar-outline" size={64} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No Events</Text>
          <Text style={styles.emptySubtitle}>Tap the + button to create your first event!</Text>
          <TouchableOpacity style={styles.exploreBtn} activeOpacity={0.85} onPress={() => navigation.navigate('Explore')}>
            <Text style={styles.exploreBtnText}>EXPLORE EVENTS</Text>
            <View style={styles.exploreBtnIcon}>
              <Ionicons name="arrow-forward" size={18} color={colors.primary} />
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={displayEvents}
          contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} activeOpacity={0.8}
              onPress={() => navigation.navigate('EventDetails', { event: item })}>
              <View style={styles.imagePlaceholder}>
                <Ionicons name="calendar" size={28} color={colors.primary} />
              </View>
              <View style={styles.info}>
                <Text style={styles.date}>{item.fullDate || `${item.date} ${item.month || ''}`}</Text>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="location-outline" size={14} color={colors.grey} />
                  <Text style={{ fontSize: 13, color: colors.grey, marginLeft: 4 }} numberOfLines={1}>{item.location}</Text>
                </View>
              </View>
              <TouchableOpacity style={{ justifyContent: 'flex-start', paddingTop: 4 }} onPress={() => toggleBookmark(item.id)}>
                <Ionicons
                  name={isBookmarked(item.id) ? 'bookmark' : 'bookmark-outline'}
                  size={18}
                  color={isBookmarked(item.id) ? colors.primary : colors.secondary}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9FF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 8, backgroundColor: colors.white },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  tabRow: { flexDirection: 'row', backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  tabActive: { borderBottomWidth: 3, borderBottomColor: colors.primary },
  tabText: { fontSize: 15, fontWeight: '600', color: colors.grey },
  tabTextActive: { color: colors.primary },
  card: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: 16, marginBottom: 14, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 4 },
  imagePlaceholder: { width: 80, height: 92, borderRadius: 14, backgroundColor: 'rgba(86,105,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  date: { fontSize: 13, color: colors.primary, fontWeight: '500', marginBottom: 4 },
  title: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 4, lineHeight: 21 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyIcon: { width: 120, height: 120, borderRadius: 40, backgroundColor: 'rgba(86,105,255,0.08)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  emptyTitle: { fontSize: 24, fontWeight: '700', color: colors.dark, marginBottom: 12 },
  emptySubtitle: { fontSize: 15, color: colors.grey, textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  exploreBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 28, shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  exploreBtnText: { color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1, marginRight: 12 },
  exploreBtnIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});

export default EventsScreen;

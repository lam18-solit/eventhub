import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, StatusBar, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { categories } from '../constants/data';
import CategoryChip from '../components/CategoryChip';
import EventCard from '../components/EventCard';
import CustomDrawer from '../components/CustomDrawer';
import { useAuth } from '../context/AppContext';
import { useEvents } from '../context/AppContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { events, toggleBookmark, isBookmarked } = useEvents();
  const [activeCategory, setActiveCategory] = useState(1);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const upcomingEvents = events.slice(0, 5);
  const nearbyEvents = events.slice(5, 8);

  const renderNearbyEvent = (event) => (
    <TouchableOpacity key={event.id} style={styles.nearbyCard} activeOpacity={0.8}
      onPress={() => navigation.navigate('EventDetails', { event })}>
      <View style={styles.nearbyImagePlaceholder}>
        <Ionicons name="calendar" size={28} color={colors.primary} />
      </View>
      <View style={styles.nearbyInfo}>
        <Text style={styles.nearbyDate}>{event.fullDate || `${event.date} - ${event.time}`}</Text>
        <Text style={styles.nearbyTitle} numberOfLines={2}>{event.title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location-outline" size={14} color={colors.grey} />
          <Text style={styles.nearbyLocation} numberOfLines={1}>{event.location}</Text>
        </View>
      </View>
      <TouchableOpacity style={{ justifyContent: 'flex-start', paddingTop: 4 }} onPress={() => toggleBookmark(event.id)}>
        <Ionicons
          name={isBookmarked(event.id) ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color={isBookmarked(event.id) ? colors.primary : colors.secondary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <CustomDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} navigation={navigation} />

      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <LinearGradient colors={[colors.primary, '#7B8CFF']} style={styles.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => setDrawerVisible(true)}>
              <Ionicons name="menu" size={28} color={colors.white} />
            </TouchableOpacity>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.locationLabel}>Current Location ▼</Text>
              <Text style={styles.locationText}>New York, USA</Text>
            </View>
            <TouchableOpacity style={{ position: 'relative' }} onPress={() => navigation.navigate('Notification')}>
              <Ionicons name="notifications-outline" size={24} color={colors.white} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>
          <View style={styles.searchRow}>
            <TouchableOpacity style={styles.searchContainer} activeOpacity={0.8} onPress={() => navigation.navigate('Search')}>
              <Ionicons name="search" size={22} color={colors.white} />
              <Text style={{ flex: 1, marginLeft: 10, fontSize: 16, color: 'rgba(255,255,255,0.6)' }}>Search...</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterBtn} onPress={() => navigation.navigate('Filter')}>
              <Ionicons name="options-outline" size={22} color={colors.white} />
              <Text style={{ color: colors.white, marginLeft: 6, fontSize: 14, fontWeight: '500' }}>Filters</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 4 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 8 }}>
            {categories.map((cat) => (
              <CategoryChip key={cat.id} name={cat.name} icon={cat.icon} color={cat.color} isActive={activeCategory === cat.id} onPress={() => setActiveCategory(cat.id)} />
            ))}
          </ScrollView>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => navigation.navigate('Events')}>
              <Text style={{ fontSize: 14, color: colors.grey, marginRight: 2 }}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.grey} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={upcomingEvents}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <EventCard
                event={item}
                onPress={() => navigation.navigate('EventDetails', { event: item })}
                bookmarked={isBookmarked(item.id)}
                onBookmark={() => toggleBookmark(item.id)}
              />
            )}
          />
        </View>

        <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
          <LinearGradient colors={['#46CDFB', '#29D697']} style={{ borderRadius: 16, padding: 20 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.white, marginBottom: 4 }}>Invite your friends</Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 14 }}>Get $20 for ticket</Text>
            <TouchableOpacity style={{ backgroundColor: colors.white, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 20, alignSelf: 'flex-start' }} onPress={() => navigation.navigate('InviteFriend')}>
              <Text style={{ color: '#29D697', fontWeight: '700', fontSize: 13 }}>INVITE</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearby You</Text>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => navigation.navigate('Events')}>
              <Text style={{ fontSize: 14, color: colors.grey, marginRight: 2 }}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.grey} />
            </TouchableOpacity>
          </View>
          {nearbyEvents.map(renderNearbyEvent)}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9FF' },
  header: { paddingTop: 50, paddingBottom: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 20 },
  locationLabel: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
  locationText: { fontSize: 15, fontWeight: '600', color: colors.white },
  notifDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#29D697', position: 'absolute', top: 0, right: 0 },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  searchContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 14, paddingHorizontal: 14, height: 48, marginRight: 12 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 14, paddingHorizontal: 14, height: 48 },
  section: { paddingTop: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: colors.dark },
  nearbyCard: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: 16, marginHorizontal: 24, marginBottom: 14, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 4 },
  nearbyImagePlaceholder: { width: 80, height: 80, borderRadius: 14, backgroundColor: 'rgba(86,105,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  nearbyInfo: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  nearbyDate: { fontSize: 13, color: colors.primary, fontWeight: '500', marginBottom: 4 },
  nearbyTitle: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 4, lineHeight: 21 },
  nearbyLocation: { fontSize: 13, color: colors.grey, marginLeft: 4 },
});

export default HomeScreen;

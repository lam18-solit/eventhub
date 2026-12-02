import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useEvents } from '../context/AppContext';

const EventDetailsScreen = ({ route, navigation }) => {
  const { event } = route.params;
  const { toggleBookmark, isBookmarked } = useEvents();
  const bookmarked = isBookmarked(event.id);

  const handleShare = () => {
    navigation.navigate('Share', { event });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View style={{ position: 'relative', height: 260 }}>
          {event.image ? (
            <Image source={{ uri: event.image }} style={{ width: '100%', height: '100%' }} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="calendar" size={80} color="rgba(255,255,255,0.5)" />
            </View>
          )}
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.3)' }} />
          <View style={styles.heroNav}>
            <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={colors.white} />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: '600', color: colors.white }}>Event Details</Text>
            <TouchableOpacity style={styles.navBtn} onPress={() => toggleBookmark(event.id)}>
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={24}
                color={bookmarked ? '#FFD700' : colors.white}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.goingBadge}>
            <View style={{ flexDirection: 'row', width: 68, height: 30, marginRight: 4 }}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={[styles.avatar, { left: i * 20, backgroundColor: ['#6C63FF', '#FF6584', '#29D697'][i] }]}>
                  <Ionicons name="person" size={14} color={colors.white} />
                </View>
              ))}
            </View>
            <Text style={{ flex: 1, fontSize: 14, color: colors.primary, fontWeight: '600' }}>
              +{event.going || 0} Going
            </Text>
            <TouchableOpacity
              style={{ backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: 18, paddingVertical: 8 }}
              onPress={() => navigation.navigate('InviteFriend')}
            >
              <Text style={{ color: colors.white, fontSize: 13, fontWeight: '600' }}>Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ paddingTop: 40, paddingHorizontal: 24 }}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBg}><Ionicons name="calendar-outline" size={22} color={colors.primary} /></View>
            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={styles.infoTitle}>{event.fullDate || event.date}</Text>
              <Text style={styles.infoSub}>{event.time || 'See full details'}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBg}><Ionicons name="location-outline" size={22} color={colors.primary} /></View>
            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={styles.infoTitle}>{event.location}</Text>
              <Text style={styles.infoSub}>Tap to view on map</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.organizerRow}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('OrganizerProfile', { organizer: { name: event.organizer, following: 350, followers: 346 } })}
          >
            <View style={[styles.infoIconBg, { marginLeft: 0 }]}>
              <Ionicons name="person" size={24} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.infoTitle}>{event.organizer || 'Organizer'}</Text>
              <Text style={styles.infoSub}>{event.organizerRole || 'Event Organizer'}</Text>
            </View>
            <TouchableOpacity style={{ backgroundColor: colors.primary, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 8 }}>
              <Text style={{ color: colors.white, fontSize: 14, fontWeight: '600' }}>Follow</Text>
            </TouchableOpacity>
          </TouchableOpacity>
          <Text style={{ fontSize: 20, fontWeight: '700', color: colors.dark, marginBottom: 12 }}>About Event</Text>
          <Text style={{ fontSize: 15, color: colors.grey, lineHeight: 24 }}>
            {event.about || 'Join this amazing event for a great time with others!'}
          </Text>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.buyContainer}>
        <TouchableOpacity style={styles.buyButton} activeOpacity={0.85} onPress={handleShare}>
          <Text style={styles.buyText}>
            {event.price > 0 ? `BUY TICKET $${event.price}` : 'FREE EVENT – JOIN NOW'}
          </Text>
          <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  imagePlaceholder: { width: '100%', height: '100%', backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  heroNav: { position: 'absolute', top: 50, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  navBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  goingBadge: { position: 'absolute', bottom: -24, left: 24, right: 24, backgroundColor: colors.white, borderRadius: 25, flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8 },
  avatar: { width: 28, height: 28, borderRadius: 14, position: 'absolute', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.white },
  eventTitle: { fontSize: 32, fontWeight: '700', color: colors.dark, lineHeight: 40, marginBottom: 24 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  infoIconBg: { width: 48, height: 48, borderRadius: 14, backgroundColor: 'rgba(86,105,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  infoTitle: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 2 },
  infoSub: { fontSize: 13, color: colors.grey },
  organizerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 24, backgroundColor: '#F9F9FF', borderRadius: 16, padding: 14 },
  buyContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 24, paddingBottom: 30, paddingTop: 14, backgroundColor: colors.white },
  buyButton: { backgroundColor: colors.primary, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 24, shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 15, elevation: 10 },
  buyText: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase' },
});

export default EventDetailsScreen;

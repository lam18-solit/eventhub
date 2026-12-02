import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const EventCard = ({ event, onPress, style, bookmarked, onBookmark }) => (
  <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.9}>
    <View style={styles.imageContainer}>
      {event.image ? (
        <Image source={{ uri: event.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Ionicons name="calendar" size={40} color="rgba(255,255,255,0.6)" />
        </View>
      )}
      <View style={styles.dateBadge}>
        <Text style={styles.dateNum}>{event.date || '?'}</Text>
        <Text style={styles.dateMonth}>{event.month || ''}</Text>
      </View>
      <TouchableOpacity style={styles.bookmarkBtn} onPress={onBookmark}>
        <Ionicons
          name={bookmarked ? 'bookmark' : 'bookmark-outline'}
          size={18}
          color={bookmarked ? colors.primary : colors.secondary}
        />
      </TouchableOpacity>
    </View>
    <View style={styles.info}>
      <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
      <View style={styles.goingRow}>
        <View style={styles.avatarStack}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={[styles.avatar, { left: i * 16, backgroundColor: ['#6C63FF', '#FF6584', '#29D697'][i] }]}>
              <Ionicons name="person" size={12} color={colors.white} />
            </View>
          ))}
        </View>
        <Text style={styles.goingText}>+{event.going || 0} Going</Text>
      </View>
      <View style={styles.locationRow}>
        <Ionicons name="location-outline" size={16} color={colors.grey} />
        <Text style={styles.locationText} numberOfLines={1}>{event.location || 'Unknown location'}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { width: 240, backgroundColor: colors.white, borderRadius: 20, marginRight: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8, overflow: 'hidden' },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 140, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  imagePlaceholder: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  dateBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center' },
  dateNum: { fontSize: 16, fontWeight: '700', color: colors.secondary },
  dateMonth: { fontSize: 10, fontWeight: '600', color: colors.secondary, textTransform: 'uppercase' },
  bookmarkBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 10, padding: 8 },
  info: { padding: 14 },
  title: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 10, lineHeight: 22 },
  goingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatarStack: { flexDirection: 'row', width: 60, height: 24, marginRight: 8 },
  avatar: { width: 24, height: 24, borderRadius: 12, position: 'absolute', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.white },
  goingText: { fontSize: 13, color: colors.primary, fontWeight: '500' },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 13, color: colors.grey, marginLeft: 4, flex: 1 },
});

export default EventCard;

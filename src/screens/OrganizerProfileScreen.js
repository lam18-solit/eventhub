import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const organizerEvents = [
  {
    id: 201,
    title: "A virtual evening of smooth jazz",
    dateDisplay: "1ST MAY- SAT -2:00 PM",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80",
    location: "36 Guild Street London, UK",
    going: 20,
    price: 50,
    organizer: "David Silbia",
    organizerRole: "Organizer",
    about: "A virtual evening of smooth jazz with top musicians."
  },
  {
    id: 202,
    title: "Jo malone london's mother's day",
    dateDisplay: "1ST MAY- SAT -2:00 PM",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=600&auto=format&fit=crop&q=80",
    location: "Radius Gallery, New York",
    going: 15,
    price: 45,
    organizer: "David Silbia",
    organizerRole: "Organizer",
    about: "Special Mother's Day celebration with exclusive sampling."
  },
  {
    id: 203,
    title: "Women's leadership conference",
    dateDisplay: "1ST MAY- SAT -2:00 PM",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80",
    location: "Convention Center, NY",
    going: 35,
    price: 80,
    organizer: "David Silbia",
    organizerRole: "Organizer",
    about: "Empowering female leaders across industries."
  }
];

const reviewsList = [
  {
    id: 1,
    name: "Rocks Velkeinjen",
    date: "10 Feb",
    rating: 5,
    text: "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcadbda?w=120&h=120&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Angelina Zolly",
    date: "10 Feb",
    rating: 4,
    text: "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Zenifero Bolex",
    date: "10 Feb",
    rating: 5,
    text: "Wonderful event with great atmosphere and amazing people.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face"
  }
];

const organizerAvatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop&crop=face';

const OrganizerProfileScreen = ({ navigation, route }) => {
  const organizer = route?.params?.organizer || { name: 'David Silbia', following: 350, followers: 346 };
  const [activeTab, setActiveTab] = useState('ABOUT');
  const [isFollowing, setIsFollowing] = useState(false);
  const tabs = ['ABOUT', 'EVENT', 'REVIEWS'];

  const renderAbout = () => (
    <View style={styles.tabContent}>
      <Text style={styles.aboutText}>
        Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.{' '}
        <Text style={{ color: colors.primary, fontWeight: '600' }}>Read More</Text>
      </Text>
    </View>
  );

  const renderEvents = () => (
    <View style={styles.tabContent}>
      {organizerEvents.map(event => (
        <TouchableOpacity
          key={event.id}
          style={styles.eventCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('EventDetails', { event: { ...event, fullDate: event.dateDisplay } })}
        >
          <Image source={{ uri: event.image }} style={styles.eventImage} />
          <View style={styles.eventInfo}>
            <Text style={styles.eventDate}>{event.dateDisplay}</Text>
            <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderReviews = () => (
    <View style={styles.tabContent}>
      {reviewsList.map(review => (
        <View key={review.id} style={styles.reviewCard}>
          <View style={styles.reviewHeaderRow}>
            <View style={styles.reviewAvatar}>
              <Image source={{ uri: review.avatar }} style={styles.reviewAvatarImage} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.reviewName}>{review.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <Ionicons
                    key={i}
                    name={i <= review.rating ? 'star' : 'star-outline'}
                    size={14}
                    color="#F59E0B"
                    style={{ marginRight: 2 }}
                  />
                ))}
              </View>
            </View>
            <Text style={styles.reviewDate}>{review.date}</Text>
          </View>
          <Text style={styles.reviewText}>{review.text}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.dark} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={22} color={colors.dark} />
          </TouchableOpacity>
        </View>

        {/* Profile Info Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Image source={{ uri: organizerAvatar }} style={styles.avatarImage} />
          </View>
          <Text style={styles.name}>{organizer.name}</Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{organizer.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{organizer.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Action Buttons Row */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.followBtn, isFollowing && styles.followBtnActive]}
              onPress={() => setIsFollowing(!isFollowing)}
              activeOpacity={0.85}
            >
              <Ionicons name={isFollowing ? 'checkmark' : 'person-add'} size={16} color={colors.white} style={{ marginRight: 6 }} />
              <Text style={styles.followText}>{isFollowing ? 'Following' : 'Follow'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.messageBtn} activeOpacity={0.85}>
              <Ionicons name="chatbubble-outline" size={16} color={colors.primary} style={{ marginRight: 6 }} />
              <Text style={styles.messageText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs Bar */}
        <View style={styles.tabRow}>
          {tabs.map(tab => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Dynamic Tab Content */}
        {activeTab === 'ABOUT' && renderAbout()}
        {activeTab === 'EVENT' && renderEvents()}
        {activeTab === 'REVIEWS' && renderReviews()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  backBtn: { padding: 2 },
  profileSection: { alignItems: 'center', marginTop: 8 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E9EAEC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    overflow: 'hidden',
  },
  avatarImage: { width: '100%', height: '100%' },
  name: { fontSize: 24, fontWeight: '700', color: colors.dark, marginBottom: 12 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 200,
    marginBottom: 18,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, height: 30, backgroundColor: '#E4DFDF' },
  statNum: { fontSize: 18, fontWeight: '700', color: colors.dark },
  statLabel: { fontSize: 12, color: colors.grey, marginTop: 2 },
  actionsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  followBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  followBtnActive: { backgroundColor: '#4CAF50' },
  followText: { color: colors.white, fontSize: 16, fontWeight: '600' },
  messageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  messageText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginBottom: 14,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabActive: { borderBottomWidth: 3, borderBottomColor: colors.primary },
  tabText: { fontSize: 14, fontWeight: '600', color: colors.grey, letterSpacing: 0.5 },
  tabTextActive: { color: colors.primary },
  tabContent: { paddingHorizontal: 20, paddingTop: 6 },
  aboutText: { fontSize: 16, color: colors.grey, lineHeight: 24 },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  eventImage: { width: 80, height: 80, borderRadius: 10 },
  eventInfo: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  eventDate: { fontSize: 12, color: colors.primary, fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
  eventTitle: { fontSize: 16, fontWeight: '700', color: colors.dark, lineHeight: 22 },
  reviewCard: { marginBottom: 16, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#F4F4F4' },
  reviewHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(86,105,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  reviewAvatarImage: { width: '100%', height: '100%' },
  reviewName: { fontSize: 16, fontWeight: '700', color: colors.dark },
  reviewDate: { fontSize: 14, color: colors.grey },
  reviewText: { fontSize: 15, color: colors.grey, lineHeight: 22 },
});

export default OrganizerProfileScreen;

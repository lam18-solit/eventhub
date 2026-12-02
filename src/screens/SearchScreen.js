import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useEvents } from '../context/AppContext';

const SearchScreen = ({ navigation }) => {
  const { events, toggleBookmark, isBookmarked } = useEvents();
  const [searchText, setSearchText] = useState('');

  const filteredEvents = searchText.trim().length === 0
    ? []
    : events.filter(e =>
        e.title.toLowerCase().includes(searchText.toLowerCase()) ||
        (e.location && e.location.toLowerCase().includes(searchText.toLowerCase()))
      );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={22} color={colors.grey} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search events, locations..."
          placeholderTextColor={colors.grey}
          value={searchText}
          onChangeText={setSearchText}
          autoFocus
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Ionicons name="close-circle" size={20} color={colors.grey} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredEvents}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Ionicons
              name={searchText.length === 0 ? 'search-outline' : 'sad-outline'}
              size={64}
              color={colors.lightGrey}
            />
            <Text style={styles.emptyTitle}>
              {searchText.length === 0 ? 'Start Searching' : 'No Results Found'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {searchText.length === 0
                ? 'Type to search for events or locations'
                : 'Try different keywords'}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('EventDetails', { event: item })}
          >
            <View style={styles.imagePlaceholder}>
              <Ionicons name="calendar" size={28} color={colors.primary} />
            </View>
            <View style={styles.info}>
              <Text style={styles.date}>{item.fullDate || item.date}</Text>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="location-outline" size={14} color={colors.grey} />
                <Text style={{ fontSize: 13, color: colors.grey, marginLeft: 4 }} numberOfLines={1}>{item.location}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => toggleBookmark(item.id)} style={{ justifyContent: 'flex-start', paddingTop: 4 }}>
              <Ionicons
                name={isBookmarked(item.id) ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={isBookmarked(item.id) ? colors.primary : colors.secondary}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9FF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16, backgroundColor: colors.white },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, paddingHorizontal: 16, marginHorizontal: 24, marginVertical: 16, height: 50 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: colors.dark },
  card: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: 16, marginBottom: 14, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 4 },
  imagePlaceholder: { width: 80, height: 92, borderRadius: 14, backgroundColor: 'rgba(86,105,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  date: { fontSize: 13, color: colors.primary, fontWeight: '500', marginBottom: 4 },
  title: { fontSize: 16, fontWeight: '600', color: colors.dark, marginBottom: 4, lineHeight: 21 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.dark, marginTop: 20 },
  emptySubtitle: { fontSize: 15, color: colors.grey, marginTop: 8, textAlign: 'center' },
});

export default SearchScreen;

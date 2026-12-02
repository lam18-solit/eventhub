import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, ScrollView, Image, FlatList, Dimensions, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { upcomingEvents, nearbyEvents } from '../constants/data';

const { width } = Dimensions.get('window');

const mapEvents = [
  {
    id: 101,
    title: "International Band Music Concert",
    date: "10 June",
    time: "20:00",
    fullDate: "10 June 2026, 8:00 PM",
    location: "36 Guild Street London, UK",
    category: "Music",
    lat: 40.7580,
    lng: -73.9855,
    color: "#5669FF",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
    going: 20,
    price: 60,
    organizer: "David Silbia",
    organizerRole: "Organizer",
    about: "Enjoy live performances from top international bands!"
  },
  {
    id: 102,
    title: "Jo Malone London's Mother's Day",
    date: "15 June",
    time: "10:00",
    fullDate: "15 June 2026, 10:00 AM",
    location: "Radius Gallery, New York",
    category: "Art",
    lat: 40.7128,
    lng: -74.0060,
    color: "#FF5648",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=600&auto=format&fit=crop&q=80",
    going: 15,
    price: 45,
    organizer: "Joan Baker",
    organizerRole: "Organizer",
    about: "Special Mother's Day celebration with exclusive fragrance sampling."
  },
  {
    id: 103,
    title: "Women's Leadership Seminar 2026",
    date: "20 June",
    time: "14:00",
    fullDate: "20 June 2026, 2:00 PM",
    location: "Convention Center, NY",
    category: "Sports",
    lat: 40.7484,
    lng: -73.9857,
    color: "#29D697",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80",
    going: 35,
    price: 80,
    organizer: "Clara Tolson",
    organizerRole: "Organizer",
    about: "Empowering female leaders across industries."
  },
  {
    id: 104,
    title: "International Kids Safe Food Festival",
    date: "25 June",
    time: "11:00",
    fullDate: "25 June 2026, 11:00 AM",
    location: "Central Park West, NY",
    category: "Food",
    lat: 40.7829,
    lng: -73.9654,
    color: "#F59E0B",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
    going: 50,
    price: 30,
    organizer: "Foodies Hub",
    organizerRole: "Organizer",
    about: "Organic, child-friendly delicious recipes and live cooking."
  },
  {
    id: 105,
    title: "Gala Music & Dance Festival",
    date: "01 July",
    time: "18:00",
    fullDate: "01 July 2026, 6:00 PM",
    location: "Brooklyn Waterfront, NY",
    category: "Music",
    lat: 40.7061,
    lng: -73.9969,
    color: "#46CDFB",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",
    going: 42,
    price: 55,
    organizer: "Ronald C. Kinney",
    organizerRole: "Organizer",
    about: "Spectacular music & dance night under the city lights."
  }
];

const filterCategories = [
  { id: 'All', name: 'All', icon: 'grid-outline', color: '#5669FF' },
  { id: 'Sports', name: 'Sports', icon: 'basketball-outline', color: '#FF5648' },
  { id: 'Music', name: 'Music', icon: 'musical-notes-outline', color: '#F59E0B' },
  { id: 'Art', name: 'Art', icon: 'color-palette-outline', color: '#46CDFB' },
  { id: 'Food', name: 'Food', icon: 'restaurant-outline', color: '#29D697' },
];

const MapScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedEventId, setSelectedEventId] = useState(mapEvents[0].id);
  const webViewRef = useRef(null);
  const flatListRef = useRef(null);

  const filteredEvents = selectedCategory === 'All'
    ? mapEvents
    : mapEvents.filter(e => e.category === selectedCategory);

  const leafletHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        html, body, #map { height: 100%; width: 100%; margin: 0; padding: 0; background: #eef0ff; }
        .custom-pin {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 19px 19px 19px 4px;
          transform: rotate(-45deg);
          box-shadow: 0px 4px 10px rgba(0,0,0,0.25);
          transition: all 0.25s ease-in-out;
        }
        .custom-pin-inner {
          transform: rotate(45deg);
          width: 20px;
          height: 20px;
          border-radius: 10px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .custom-pin.active {
          width: 48px;
          height: 48px;
          border-radius: 24px 24px 24px 6px;
          box-shadow: 0px 8px 18px rgba(0,0,0,0.35);
          z-index: 1000 !important;
        }
        .leaflet-control-attribution { display: none !important; }
        .leaflet-bar { border: none !important; box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important; }
        .leaflet-bar a { border-radius: 10px !important; margin-bottom: 6px; width: 34px !important; height: 34px !important; line-height: 34px !important; color: #5669FF !important; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        var map = L.map('map', { zoomControl: false }).setView([40.7484, -73.9857], 13);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          maxZoom: 19,
          subdomains: 'abcd'
        }).addTo(map);

        L.control.zoom({ position: 'topright' }).addTo(map);

        var markersMap = {};
        var eventsData = ${JSON.stringify(mapEvents)};

        function renderMarkers(filteredCat, activeId) {
          Object.values(markersMap).forEach(function(m) { map.removeLayer(m); });
          markersMap = {};

          eventsData.forEach(function(ev) {
            if (filteredCat !== 'All' && ev.category !== filteredCat) return;

            var isActive = ev.id === activeId;
            var pinHtml = '<div class="custom-pin ' + (isActive ? 'active' : '') + '" style="background: ' + ev.color + ';">' +
                          '<div class="custom-pin-inner"></div>' +
                          '</div>';

            var icon = L.divIcon({
              className: '',
              html: pinHtml,
              iconSize: [40, 40],
              iconAnchor: [20, 40]
            });

            var marker = L.marker([ev.lat, ev.lng], { icon: icon }).addTo(map);

            marker.on('click', function() {
              window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'SELECT_EVENT', id: ev.id }));
            });

            markersMap[ev.id] = marker;
          });
        }

        renderMarkers('All', ${mapEvents[0].id});

        document.addEventListener('message', function(e) {
          try {
            var data = JSON.parse(e.data);
            if (data.type === 'PAN_TO') {
              map.flyTo([data.lat, data.lng], 14, { duration: 1.2 });
              renderMarkers(data.category || 'All', data.id);
            } else if (data.type === 'FILTER') {
              renderMarkers(data.category, data.activeId);
            }
          } catch(err) {}
        });
      </script>
    </body>
    </html>
  `;

  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'SELECT_EVENT') {
        setSelectedEventId(data.id);
        const index = filteredEvents.findIndex(e => e.id === data.id);
        if (index !== -1 && flatListRef.current) {
          flatListRef.current.scrollToIndex({ index, animated: true });
        }
      }
    } catch (e) {}
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    const available = catId === 'All' ? mapEvents : mapEvents.filter(e => e.category === catId);
    if (available.length > 0) {
      const firstId = available[0].id;
      setSelectedEventId(firstId);
      if (webViewRef.current) {
        webViewRef.current.postMessage(JSON.stringify({
          type: 'FILTER',
          category: catId,
          activeId: firstId
        }));
      }
    }
  };

  const handleCardScroll = (ev) => {
    setSelectedEventId(ev.id);
    if (webViewRef.current) {
      webViewRef.current.postMessage(JSON.stringify({
        type: 'PAN_TO',
        lat: ev.lat,
        lng: ev.lng,
        id: ev.id,
        category: selectedCategory
      }));
    }
  };

  const centerOnMyLocation = () => {
    if (webViewRef.current && filteredEvents.length > 0) {
      const first = filteredEvents[0];
      webViewRef.current.postMessage(JSON.stringify({
        type: 'PAN_TO',
        lat: first.lat,
        lng: first.lng,
        id: first.id,
        category: selectedCategory
      }));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Real Interactive Map WebView */}
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: leafletHtml }}
        style={styles.webView}
        onMessage={handleMessage}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
      />

      {/* Top Header & Search Bar Overlay */}
      <View style={styles.topOverlay}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={22} color={colors.dark} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.searchBar}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Search')}
          >
            <Ionicons name="search" size={18} color={colors.grey} />
            <Text style={styles.searchText}>Search for events, places...</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Filter')}>
            <Ionicons name="options-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Category Chips Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {filterCategories.map(cat => {
            const isActive = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  isActive && { backgroundColor: cat.color, borderColor: cat.color }
                ]}
                onPress={() => handleCategorySelect(cat.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={cat.icon}
                  size={16}
                  color={isActive ? colors.white : cat.color}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.categoryText, isActive && { color: colors.white }]}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Floating My Location Button */}
      <TouchableOpacity
        style={styles.locationFab}
        activeOpacity={0.85}
        onPress={centerOnMyLocation}
      >
        <Ionicons name="navigate" size={22} color={colors.primary} />
      </TouchableOpacity>

      {/* Bottom Horizontal Events Carousel */}
      <View style={styles.bottomCarouselContainer}>
        <FlatList
          ref={flatListRef}
          data={filteredEvents}
          horizontal
          pagingEnabled={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          snapToInterval={width * 0.82 + 12}
          decelerationRate="fast"
          renderItem={({ item }) => {
            const isSelected = item.id === selectedEventId;
            return (
              <TouchableOpacity
                style={[styles.eventCard, isSelected && styles.eventCardSelected]}
                activeOpacity={0.9}
                onPress={() => {
                  handleCardScroll(item);
                  navigation.navigate('EventDetails', { event: item });
                }}
              >
                <Image source={{ uri: item.image }} style={styles.cardImage} />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardDate}>{item.fullDate}</Text>
                  <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="location-outline" size={14} color={colors.grey} />
                    <Text style={styles.cardLocation} numberOfLines={1}>{item.location}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.bookmarkBtn} onPress={() => navigation.navigate('Share', { event: item })}>
                  <Ionicons name="bookmark" size={18} color={colors.secondary} />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF0FF' },
  webView: { flex: 1 },
  topOverlay: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 44,
    left: 0,
    right: 0,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: 'center',
    justify: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 44,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  searchText: { fontSize: 14, color: colors.grey, marginLeft: 8 },
  categoryScroll: { paddingHorizontal: 16 },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 9,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  categoryText: { fontSize: 13, fontWeight: '600', color: colors.dark },
  locationFab: {
    position: 'absolute',
    right: 20,
    bottom: 210,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justify: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 8,
  },
  bottomCarouselContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 95 : 80,
    left: 0,
    right: 0,
  },
  eventCard: {
    width: width * 0.82,
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 10,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    alignItems: 'center',
  },
  eventCardSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  cardImage: { width: 84, height: 84, borderRadius: 14 },
  cardInfo: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  cardDate: { fontSize: 12, color: colors.primary, fontWeight: '600', marginBottom: 2 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.dark, marginBottom: 4 },
  cardLocation: { fontSize: 12, color: colors.grey, marginLeft: 4, flex: 1 },
  bookmarkBtn: { padding: 6, alignSelf: 'flex-start' },
});

export default MapScreen;

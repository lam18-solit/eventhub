import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const filterCategories = [
  { id: 1, name: 'Sports', icon: 'basketball-outline', color: '#FF5648' },
  { id: 2, name: 'Music', icon: 'musical-notes-outline', color: '#F59E0B' },
  { id: 3, name: 'Art', icon: 'color-palette-outline', color: '#46CDFB' },
  { id: 4, name: 'Food', icon: 'restaurant-outline', color: '#29D697' },
];

const timeFilters = ['Today', 'Tomorrow', 'This week'];

const FilterScreen = ({ navigation }) => {
  const [selectedCategories, setSelectedCategories] = useState([1]);
  const [selectedTime, setSelectedTime] = useState('Today');
  const [priceRange, setPriceRange] = useState([20, 120]);

  const toggleCategory = (id) => {
    setSelectedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filter</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={colors.dark} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 28 }}>
          {filterCategories.map(cat => {
            const isActive = selectedCategories.includes(cat.id);
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.catChip, isActive && { backgroundColor: cat.color }]}
                onPress={() => toggleCategory(cat.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.catIcon, isActive && { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
                  <Ionicons name={cat.icon} size={20} color={isActive ? colors.white : cat.color} />
                </View>
                <Text style={[styles.catText, isActive && { color: colors.white }]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>Time & Date</Text>
        <View style={styles.timeRow}>
          {timeFilters.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.timeChip, selectedTime === t && styles.timeChipActive]}
              onPress={() => setSelectedTime(t)}
            >
              <Text style={[styles.timeText, selectedTime === t && styles.timeTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.chooseDateBtn}>
          <Ionicons name="calendar-outline" size={20} color={colors.primary} />
          <Text style={styles.chooseDateText}>Choose from calendar</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.grey} />
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Location</Text>
        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <Ionicons name="location" size={20} color={colors.primary} />
          </View>
          <Text style={styles.locationText}>New York, USA</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.grey} />
        </View>

        <Text style={styles.sectionTitle}>Select price range</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>${priceRange[0]}</Text>
          <View style={styles.priceBar}>
            <View style={styles.priceBarFill} />
            <View style={[styles.priceHandle, { left: '15%' }]} />
            <View style={[styles.priceHandle, { left: '75%' }]} />
          </View>
          <Text style={styles.priceText}>${priceRange[1]}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.resetBtn} onPress={() => { setSelectedCategories([]); setSelectedTime('Today'); }}>
          <Text style={styles.resetText}>RESET</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
          <Text style={styles.applyText}>APPLY</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: colors.dark },
  content: { paddingHorizontal: 24, paddingBottom: 100 },
  catChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, marginRight: 12 },
  catIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.05)', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  catText: { fontSize: 15, fontWeight: '500', color: colors.dark },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.dark, marginBottom: 16 },
  timeRow: { flexDirection: 'row', marginBottom: 20 },
  timeChip: { borderRadius: 12, borderWidth: 1.5, borderColor: '#E4DFDF', paddingHorizontal: 20, paddingVertical: 10, marginRight: 12 },
  timeChipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  timeText: { fontSize: 15, fontWeight: '500', color: colors.grey },
  timeTextActive: { color: colors.white },
  chooseDateBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 28 },
  chooseDateText: { flex: 1, marginLeft: 10, fontSize: 15, color: colors.dark, fontWeight: '500' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  locationIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(86,105,255,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  locationText: { flex: 1, fontSize: 16, fontWeight: '500', color: colors.dark },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  priceText: { fontSize: 16, fontWeight: '600', color: colors.primary, width: 50 },
  priceBar: { flex: 1, height: 4, backgroundColor: '#E4DFDF', borderRadius: 2, marginHorizontal: 10, position: 'relative' },
  priceBarFill: { position: 'absolute', left: '15%', right: '25%', top: 0, bottom: 0, backgroundColor: colors.primary, borderRadius: 2 },
  priceHandle: { position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.primary, top: -8 },
  bottomRow: { flexDirection: 'row', paddingHorizontal: 24, paddingBottom: 36, paddingTop: 14, backgroundColor: colors.white },
  resetBtn: { flex: 1, borderRadius: 14, borderWidth: 1.5, borderColor: '#E4DFDF', paddingVertical: 16, marginRight: 14, alignItems: 'center' },
  resetText: { fontSize: 16, fontWeight: '600', color: colors.dark, letterSpacing: 1 },
  applyBtn: { flex: 1, borderRadius: 14, backgroundColor: colors.primary, paddingVertical: 16, alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  applyText: { fontSize: 16, fontWeight: '700', color: colors.white, letterSpacing: 1 },
});

export default FilterScreen;

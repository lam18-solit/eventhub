import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const CategoryChip = ({ name, icon, color, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, { backgroundColor: isActive ? color : colors.white, borderColor: isActive ? color : colors.lightGrey }]}
    onPress={onPress} activeOpacity={0.7}
  >
    <Ionicons name={icon} size={18} color={isActive ? colors.white : color} style={{ marginRight: 6 }} />
    <Text style={[styles.text, { color: isActive ? colors.white : colors.dark }]}>{name}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 18,
    borderRadius: 25, marginRight: 10, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2,
  },
  text: { fontSize: 14, fontWeight: '500' },
});

export default CategoryChip;

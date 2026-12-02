import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const CustomButton = ({ title, onPress, style, textStyle, loading, icon }) => (
  <TouchableOpacity style={[styles.button, style]} onPress={onPress} disabled={loading} activeOpacity={0.8}>
    {loading ? <ActivityIndicator color={colors.white} /> : (
      <>
        <Text style={[styles.text, textStyle]}>{title}</Text>
        {icon && <Ionicons name={icon} size={20} color={colors.white} style={{ marginLeft: 8 }} />}
      </>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary, borderRadius: 15, paddingVertical: 18, paddingHorizontal: 24,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 8,
  },
  text: { color: colors.white, fontSize: 16, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.5, flex: 1, textAlign: 'center' },
});

export default CustomButton;

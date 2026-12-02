import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  StatusBar, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../constants/colors';
import { useEvents } from '../context/AppContext';
import { useAuth } from '../context/AppContext';

const AddEventScreen = ({ navigation }) => {
  const { addEvent } = useEvents();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [about, setAbout] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !date.trim() || !location.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng điền Tên sự kiện, Ngày và Địa điểm.');
      return;
    }
    setLoading(true);
    const newEvent = await addEvent({
      title: title.trim(),
      fullDate: `${date.trim()}${time.trim() ? ' • ' + time.trim() : ''}`,
      date: date.trim(),
      month: '',
      time: time.trim(),
      location: location.trim(),
      price: parseFloat(price) || 0,
      about: about.trim() || 'Join this event for a great time!',
      going: 0,
      organizer: user?.fullName || 'Organizer',
      organizerRole: 'Event Creator',
      image: null,
    });
    setLoading(false);
    Alert.alert('Thành công!', `Sự kiện "${title}" đã được tạo.`, [
      {
        text: 'Xem ngay', onPress: () => navigation.navigate('EventDetails', { event: newEvent }),
      },
      {
        text: 'Đóng', onPress: () => {
          setTitle(''); setDate(''); setTime(''); setLocation(''); setPrice(''); setAbout('');
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Event</Text>
        <Text style={styles.headerSub}>Share your event with the community</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Event Title *</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="flag-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Event title" placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Date *</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="calendar-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="e.g. Mon, Jun 20 2026" placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Time</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="time-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={time} onChangeText={setTime} placeholder="e.g. 6:00 PM" placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Location *</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="location-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="Venue or address" placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Ticket Price ($)</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="pricetag-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="0 for free" placeholderTextColor={colors.grey} keyboardType="numeric" />
        </View>

        <Text style={styles.label}>About Event</Text>
        <View style={[styles.inputContainer, { height: 120, alignItems: 'flex-start', paddingTop: 14 }]}>
          <TextInput
            style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
            value={about} onChangeText={setAbout}
            placeholder="Describe your event..."
            placeholderTextColor={colors.grey} multiline
          />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 12 }} />
        ) : (
          <TouchableOpacity style={styles.submitBtn} activeOpacity={0.85} onPress={handleSubmit}>
            <LinearGradient colors={[colors.primary, '#8B9DFF']} style={styles.submitGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <Text style={styles.submitText}>CREATE EVENT</Text>
              <View style={styles.submitIcon}>
                <Ionicons name="arrow-forward" size={20} color={colors.primary} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
        <View style={{ height: 60 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: colors.dark },
  headerSub: { fontSize: 15, color: colors.grey, marginTop: 4 },
  content: { paddingHorizontal: 24, paddingTop: 8 },
  label: { fontSize: 15, fontWeight: '600', color: colors.dark, marginBottom: 8, marginTop: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 14, paddingHorizontal: 16, marginBottom: 18, height: 56 },
  input: { flex: 1, fontSize: 16, color: colors.dark },
  submitBtn: { borderRadius: 18, overflow: 'hidden', shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 15, elevation: 10, marginTop: 12 },
  submitGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 24 },
  submitText: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1.2 },
  submitIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});

export default AddEventScreen;

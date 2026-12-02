import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  StatusBar, ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useAuth } from '../context/AppContext';

const EditProfileScreen = ({ navigation }) => {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [about, setAbout] = useState(user?.about || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!fullName.trim()) {
      Alert.alert('Lỗi', 'Tên không được để trống.');
      return;
    }
    setLoading(true);
    const result = await updateProfile({ fullName: fullName.trim(), phone: phone.trim(), about: about.trim() });
    setLoading(false);
    if (result.success) {
      navigation.goBack();
    } else {
      Alert.alert('Lỗi', result.message);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={colors.primary} />
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Full Name</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Full name" placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Email</Text>
        <View style={[styles.inputContainer, { opacity: 0.6 }]}>
          <Ionicons name="mail-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={user?.email || ''} editable={false} placeholderTextColor={colors.grey} />
        </View>

        <Text style={styles.label}>Phone Number</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="call-outline" size={20} color={colors.grey} style={{ marginRight: 12 }} />
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone number" placeholderTextColor={colors.grey} keyboardType="phone-pad" />
        </View>

        <Text style={styles.label}>About Me</Text>
        <View style={[styles.inputContainer, { height: 120, alignItems: 'flex-start', paddingTop: 14 }]}>
          <TextInput
            style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
            value={about} onChangeText={setAbout} placeholder="Write something about yourself"
            placeholderTextColor={colors.grey} multiline
          />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 12 }} />
        ) : (
          <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85} onPress={handleSave}>
            <Text style={styles.saveBtnText}>SAVE</Text>
            <View style={styles.saveBtnIcon}>
              <Ionicons name="checkmark" size={20} color={colors.primary} />
            </View>
          </TouchableOpacity>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 24, paddingBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.dark },
  content: { paddingHorizontal: 28, paddingTop: 10 },
  avatarSection: { alignSelf: 'center', marginBottom: 30, position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(86,105,255,0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.primary },
  cameraBtn: { position: 'absolute', bottom: 0, right: -4, width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.white },
  label: { fontSize: 15, fontWeight: '600', color: colors.dark, marginBottom: 8, marginTop: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 14, paddingHorizontal: 16, marginBottom: 18, height: 56 },
  input: { flex: 1, fontSize: 16, color: colors.dark },
  saveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: 18, paddingVertical: 18, paddingHorizontal: 24, marginTop: 12, shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 15, elevation: 10 },
  saveBtnText: { flex: 1, textAlign: 'center', color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1.2 },
  saveBtnIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});

export default EditProfileScreen;

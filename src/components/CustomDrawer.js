import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { drawerMenuItems } from '../constants/data';
import { useAuth } from '../context/AppContext';

const { width } = Dimensions.get('window');

const CustomDrawer = ({ visible, onClose, navigation }) => {
  const { user, logout } = useAuth();

  if (!visible) return null;

  const handleMenuPress = (item) => {
    onClose();
    if (item.label === 'Sign Out') {
      logout(); // clears user → AppNavigator switches to AuthStack automatically
    } else if (item.label === 'My Profile') {
      navigation.navigate('Profile');
    } else if (item.label === 'Message') {
      navigation.navigate('Notification');
    } else if (item.label === 'Calendar') {
      navigation.navigate('Events');
    } else if (item.label === 'Bookmark') {
      navigation.navigate('Events');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        <View style={styles.drawerContent}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={colors.dark} />
            </TouchableOpacity>
            <View style={styles.avatar}>
              <Ionicons name="person" size={32} color={colors.primary} />
            </View>
            <Text style={styles.userName}>{user?.fullName || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email || ''}</Text>
          </View>

          <ScrollView style={styles.menuList} showsVerticalScrollIndicator={false}>
            {drawerMenuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, item.label === 'Sign Out' && styles.menuItemLogout]}
                activeOpacity={0.7}
                onPress={() => handleMenuPress(item)}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={item.label === 'Sign Out' ? colors.secondary : colors.dark}
                  style={{ marginRight: 20, width: 28 }}
                />
                <Text style={[styles.menuLabel, item.label === 'Sign Out' && { color: colors.secondary }]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.upgradeBg} activeOpacity={0.8}>
              <Ionicons name="diamond" size={18} color={colors.cyan} />
              <Text style={styles.upgradeText}>Upgrade Pro</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  backdrop: { flex: 1 },
  drawerContent: { width: width * 0.75, backgroundColor: colors.white, height: '100%', paddingTop: 50, paddingBottom: 20 },
  header: { paddingHorizontal: 24, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  closeBtn: { alignSelf: 'flex-end', padding: 4, marginBottom: 10 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(86,105,255,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  userName: { fontSize: 20, fontWeight: '700', color: colors.dark },
  userEmail: { fontSize: 13, color: colors.grey, marginTop: 2 },
  menuList: { flex: 1, paddingTop: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 24 },
  menuItemLogout: { marginTop: 8, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  menuLabel: { fontSize: 16, fontWeight: '500', color: colors.dark },
  footer: { paddingHorizontal: 24, paddingBottom: 20 },
  upgradeBg: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E7F9FF', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20 },
  upgradeText: { marginLeft: 10, fontSize: 15, fontWeight: '600', color: colors.cyan },
});

export default CustomDrawer;

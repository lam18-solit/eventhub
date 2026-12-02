import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const contacts = [
  { id: 1, name: 'Alex Lee', color: '#5669FF' },
  { id: 2, name: 'Mia Chen', color: '#FF5648' },
  { id: 3, name: 'David Kim', color: '#29D697' },
  { id: 4, name: 'Sara W.', color: '#F59E0B' },
  { id: 5, name: 'Michael', color: '#7B61FF' },
  { id: 6, name: 'Jessica', color: '#46CDFB' },
];

const socialApps = [
  { id: 1, name: 'Copy Link', icon: 'link-outline', color: '#5669FF' },
  { id: 2, name: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366' },
  { id: 3, name: 'Facebook', icon: 'logo-facebook', color: '#1877F2' },
  { id: 4, name: 'Messenger', icon: 'chatbubble', color: '#0084FF' },
  { id: 5, name: 'Twitter', icon: 'logo-twitter', color: '#1DA1F2' },
  { id: 6, name: 'Instagram', icon: 'logo-instagram', color: '#E1306C' },
];

const ShareScreen = ({ navigation, route }) => {
  const event = route?.params?.event || {};
  const [selectedContacts, setSelectedContacts] = useState([]);

  const toggleContact = (id) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {event.image && (
          <View style={styles.eventPreview}>
            <Image source={{ uri: event.image }} style={styles.eventImage} />
            <View style={styles.eventOverlay}>
              <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
              <Text style={styles.eventDate}>{event.fullDate}</Text>
            </View>
          </View>
        )}

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Share with friends</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.contactsRow}>
            {contacts.map(contact => {
              const isSelected = selectedContacts.includes(contact.id);
              return (
                <TouchableOpacity
                  key={contact.id}
                  style={styles.contactItem}
                  onPress={() => toggleContact(contact.id)}
                >
                  <View style={[styles.contactAvatar, { backgroundColor: contact.color + '15' }, isSelected && { borderWidth: 2, borderColor: contact.color }]}>
                    <Ionicons name="person" size={22} color={contact.color} />
                    {isSelected && (
                      <View style={styles.checkBadge}>
                        <Ionicons name="checkmark" size={10} color={colors.white} />
                      </View>
                    )}
                  </View>
                  <Text style={styles.contactName} numberOfLines={1}>{contact.name}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.socialGrid}>
            {socialApps.map(app => (
              <TouchableOpacity key={app.id} style={styles.socialItem}>
                <View style={[styles.socialIcon, { backgroundColor: app.color + '15' }]}>
                  <Ionicons name={app.icon} size={24} color={app.color} />
                </View>
                <Text style={styles.socialName}>{app.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {selectedContacts.length > 0 && (
            <TouchableOpacity style={styles.inviteBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
              <Text style={styles.inviteText}>INVITE</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  eventPreview: { height: 200, position: 'relative' },
  eventImage: { width: '100%', height: '100%' },
  eventOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(0,0,0,0.4)' },
  eventTitle: { fontSize: 20, fontWeight: '700', color: colors.white, marginBottom: 4 },
  eventDate: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  content: { paddingHorizontal: 24, paddingTop: 24 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: colors.dark, marginBottom: 16 },
  contactsRow: { marginBottom: 28 },
  contactItem: { alignItems: 'center', marginRight: 16, width: 64 },
  contactAvatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 8, position: 'relative' },
  checkBadge: { position: 'absolute', bottom: 0, right: 0, width: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.white },
  contactName: { fontSize: 12, color: colors.dark, fontWeight: '500', textAlign: 'center' },
  socialGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  socialItem: { width: '33.3%', alignItems: 'center', marginBottom: 24 },
  socialIcon: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  socialName: { fontSize: 12, color: colors.grey, fontWeight: '500' },
  inviteBtn: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginBottom: 14, shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
  inviteText: { color: colors.white, fontSize: 16, fontWeight: '700', letterSpacing: 1 },
  cancelBtn: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginBottom: 40 },
  cancelText: { color: colors.dark, fontSize: 16, fontWeight: '600', letterSpacing: 1 },
});

export default ShareScreen;

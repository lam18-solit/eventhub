import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { upcomingEvents, nearbyEvents } from '../constants/data';

// ─── Seed events ─────────────────────────────────────────────────────────────
const SEED_EVENTS = [
  ...upcomingEvents,
  ...nearbyEvents.map(e => ({
    ...e,
    fullDate: `${e.date} - ${e.time}`,
    going: 10,
    price: 50,
    organizer: 'EventHub',
    organizerRole: 'Organizer',
    about: 'Join this amazing event and have a great time!',
  })),
];

// ─── Storage keys ─────────────────────────────────────────────────────────────
const STORAGE_KEYS = {
  ACCOUNTS: '@eventhub_accounts',
  CURRENT_USER: '@eventhub_current_user',
  EVENTS: '@eventhub_events',
  BOOKMARKS: '@eventhub_bookmarks',
};

// ─── Auth Context ─────────────────────────────────────────────────────────────
export const AuthContext = createContext(null);

// ─── Event Context ────────────────────────────────────────────────────────────
export const EventContext = createContext(null);

// ─── App Provider ─────────────────────────────────────────────────────────────
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);           // current logged-in user
  const [authLoading, setAuthLoading] = useState(true); // waiting for session check
  const [events, setEvents] = useState(SEED_EVENTS);
  const [bookmarks, setBookmarks] = useState([]);   // array of event ids

  // ── Restore session on app start ──────────────────────────────────────────
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const [savedUser, savedEvents, savedBookmarks] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER),
          AsyncStorage.getItem(STORAGE_KEYS.EVENTS),
          AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS),
        ]);
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedEvents) setEvents(JSON.parse(savedEvents));
        if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
      } catch (e) {
        console.warn('Failed to restore session:', e);
      } finally {
        setAuthLoading(false);
      }
    };
    restoreSession();
  }, []);

  // ── Auth: Register ────────────────────────────────────────────────────────
  const register = async (fullName, email, password) => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts = raw ? JSON.parse(raw) : [];
      const exists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return { success: false, message: 'Email này đã được đăng ký.' };
      }
      const newAccount = { fullName, email: email.toLowerCase(), password, phone: '', about: '' };
      accounts.push(newAccount);
      await AsyncStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Đã xảy ra lỗi. Vui lòng thử lại.' };
    }
  };

  // ── Auth: Login ───────────────────────────────────────────────────────────
  const login = async (email, password) => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts = raw ? JSON.parse(raw) : [];
      const account = accounts.find(
        a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
      );
      if (!account) {
        return { success: false, message: 'Sai email hoặc mật khẩu.' };
      }
      const loggedUser = { fullName: account.fullName, email: account.email, phone: account.phone, about: account.about };
      setUser(loggedUser);
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(loggedUser));
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Đã xảy ra lỗi. Vui lòng thử lại.' };
    }
  };

  // ── Auth: Logout ──────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      setUser(null);
      setBookmarks([]);
    } catch (e) {
      console.warn('Logout error:', e);
    }
  };

  // ── Auth: Update Profile ──────────────────────────────────────────────────
  const updateProfile = async (updates) => {
    try {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));

      // Also update the account in the accounts list
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts = raw ? JSON.parse(raw) : [];
      const idx = accounts.findIndex(a => a.email.toLowerCase() === updatedUser.email.toLowerCase());
      if (idx !== -1) {
        accounts[idx] = { ...accounts[idx], ...updates };
        await AsyncStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
      }
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Không thể lưu thông tin.' };
    }
  };

  // ── Events: Add Event ─────────────────────────────────────────────────────
  const addEvent = async (eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now(),
      createdBy: user?.email,
    };
    const updatedEvents = [newEvent, ...events];
    setEvents(updatedEvents);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(updatedEvents));
    } catch (e) {
      console.warn('Failed to persist events:', e);
    }
    return newEvent;
  };

  // ── Events: Toggle Bookmark ───────────────────────────────────────────────
  const toggleBookmark = async (eventId) => {
    const updated = bookmarks.includes(eventId)
      ? bookmarks.filter(id => id !== eventId)
      : [...bookmarks, eventId];
    setBookmarks(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to persist bookmarks:', e);
    }
  };

  const isBookmarked = (eventId) => bookmarks.includes(eventId);

  return (
    <AuthContext.Provider value={{ user, authLoading, login, logout, register, updateProfile }}>
      <EventContext.Provider value={{ events, bookmarks, addEvent, toggleBookmark, isBookmarked }}>
        {children}
      </EventContext.Provider>
    </AuthContext.Provider>
  );
};

// ─── Hooks ────────────────────────────────────────────────────────────────────
export const useAuth = () => useContext(AuthContext);
export const useEvents = () => useContext(EventContext);

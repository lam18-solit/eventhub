import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';
import colors from '../constants/colors';

const SocialButton = ({ title, icon, onPress }) => {
  const icons = {
    google: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/120px-Google_%22G%22_logo.svg.png',
    facebook: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/120px-Facebook_Logo_%282019%29.png',
  };
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: icons[icon] }} style={styles.icon} />
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white,
    borderRadius: 15, paddingVertical: 16, paddingHorizontal: 20, borderWidth: 1, borderColor: colors.lightGrey,
    marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  icon: { width: 26, height: 26, marginRight: 14 },
  text: { fontSize: 16, fontWeight: '500', color: colors.dark },
});

export default SocialButton;

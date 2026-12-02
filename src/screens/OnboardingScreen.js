import React, { useRef, useState } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import colors from '../constants/colors';
import { onboardingSlides } from '../constants/data';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < onboardingSlides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else { navigation.replace('SignUp'); }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) setCurrentIndex(viewableItems[0].index);
  }).current;

  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.contentCard}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={() => navigation.replace('SignUp')}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
          <View style={styles.dots}>
            {onboardingSlides.map((_, i) => (
              <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
            ))}
          </View>
          <TouchableOpacity onPress={handleNext}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <FlatList ref={flatListRef} data={onboardingSlides} renderItem={renderSlide}
        keyExtractor={(item) => item.id.toString()} horizontal pagingEnabled
        showsHorizontalScrollIndicator={false} onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  slide: { width, flex: 1 },
  imageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30, paddingTop: 60 },
  image: { width: width * 0.75, height: width * 0.75 },
  contentCard: { backgroundColor: colors.primary, borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 36, paddingTop: 40, paddingBottom: 50, minHeight: height * 0.35 },
  title: { fontSize: 24, fontWeight: '700', color: colors.white, textAlign: 'center', marginBottom: 16, lineHeight: 32 },
  description: { fontSize: 15, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 22, marginBottom: 36 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skipText: { fontSize: 16, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  nextText: { fontSize: 16, color: colors.white, fontWeight: '700' },
  dots: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 4 },
  dotActive: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.white },
});

export default OnboardingScreen;

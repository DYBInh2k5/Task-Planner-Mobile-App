import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  Text,
  Button,
  Surface,
} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../theme';

const { width: screenWidth } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  image: any;
  gradient: string[];
}

// Fix import issue - use placeholder images for now
const placeholderImage = { uri: 'https://via.placeholder.com/320x400/E3F2FD/2b8cee?text=Task+Planner' };

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Kết nối\nkhông giới hạn',
    description: 'Quản lý công việc và học tập một cách hiệu quả',
    image: placeholderImage,
    gradient: ['#E3F2FD', '#FFFFFF'],
  },
  {
    id: 2,
    title: 'Khám phá\nbản thân',
    description: 'Tìm ra phong cách học tập phù hợp với bạn',
    image: placeholderImage,
    gradient: ['#FCE4EC', '#FFFFFF'],
  },
  {
    id: 3,
    title: 'Tinh tế &\nĐơn giản',
    description: 'Trải nghiệm được thiết kế cho sự rõ ràng và dễ sử dụng',
    image: placeholderImage,
    gradient: ['#E8EAF6', '#FFFFFF'],
  },
];

interface Props {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<any>(null);

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const viewSize = event.nativeEvent.layoutMeasurement;
    const pageNum = Math.floor(contentOffset.x / viewSize.width);
    setCurrentIndex(pageNum);
  };

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({
        x: nextIndex * screenWidth,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    } else {
      onComplete();
    }
  };

  const renderSlide = (slide: OnboardingSlide, index: number) => (
    <View key={slide.id} style={styles.slide}>
      {/* Background Decorative Elements */}
      <View style={styles.decorativeBackground}>
        <View style={[styles.blob1, { backgroundColor: theme.colors.primary + '20' }]} />
        <View style={[styles.blob2, { backgroundColor: '#9C27B0' + '20' }]} />
      </View>

      {/* Main Content */}
      <View style={styles.slideContent}>
        {/* Image Container */}
        <Surface style={styles.imageContainer} elevation={2}>
          <LinearGradient
            colors={slide.gradient}
            style={styles.imageGradient}
          >
            <View style={styles.imagePlaceholder}>
              <Icon 
                name={index === 0 ? 'link' : index === 1 ? 'explore' : 'palette'} 
                size={120} 
                color={theme.colors.primary + '40'} 
              />
            </View>
          </LinearGradient>
        </Surface>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.description}>{slide.description}</Text>
        </View>
      </View>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {slides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Skip Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onComplete} style={styles.skipButton}>
          <Text style={styles.skipText}>Bỏ qua</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={styles.scrollView}
      >
        {slides.map((slide, index) => renderSlide(slide, index))}
      </ScrollView>

      {/* Bottom Controls */}
      <LinearGradient
        colors={['transparent', theme.colors.background]}
        style={styles.bottomContainer}
      >
        {renderPagination()}
        
        <Button
          mode="contained"
          onPress={goToNext}
          style={styles.actionButton}
          contentStyle={styles.actionButtonContent}
          labelStyle={styles.actionButtonLabel}
          icon={({ size, color }: { size: number; color: string }) => (
            <Icon name="arrow-forward" size={size} color={color} />
          )}
        >
          {currentIndex === slides.length - 1 ? 'Bắt đầu ngay' : 'Tiếp tục'}
        </Button>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 40,
    paddingBottom: 8,
    zIndex: 10,
  },
  skipButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#617589',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: screenWidth,
    flex: 1,
    position: 'relative',
  } as any,
  decorativeBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  } as any,
  blob1: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '50%',
    height: '30%',
    borderRadius: 1000,
    opacity: 0.3,
  } as any,
  blob2: {
    position: 'absolute',
    bottom: '20%',
    right: '-10%',
    width: '60%',
    height: '40%',
    borderRadius: 1000,
    opacity: 0.2,
  } as any,
  slideContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    zIndex: 10,
  },
  imageContainer: {
    width: 320,
    height: 400,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 32,
    backgroundColor: 'white',
  },
  imageGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    maxWidth: 300,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: theme.colors.onBackground,
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 16,
    fontWeight: '500',
    color: '#617589',
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    width: 24,
    backgroundColor: theme.colors.primary,
  },
  inactiveDot: {
    width: 6,
    backgroundColor: '#dbe0e6',
  },
  actionButton: {
    height: 56,
    borderRadius: 12,
    elevation: 4,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  actionButtonContent: {
    height: 56,
    flexDirection: 'row-reverse',
  },
  actionButtonLabel: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.15,
  },
});
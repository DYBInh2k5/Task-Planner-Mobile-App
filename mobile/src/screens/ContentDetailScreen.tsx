import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import {
  Text,
  Surface,
  Avatar,
} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../theme';

const { width: screenWidth } = Dimensions.get('window');

interface RelatedContent {
  id: string;
  title: string;
  image: string;
}

interface Props {
  route: any;
  navigation: any;
}

export default function ContentDetailScreen({ route, navigation }: Props) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1200);

  const relatedContent: RelatedContent[] = [
    {
      id: '1',
      title: 'Sắc màu của cảm xúc',
      image: 'https://via.placeholder.com/160x112/4facfe/ffffff?text=Colors',
    },
    {
      id: '2',
      title: 'Kiến trúc và không gian',
      image: 'https://via.placeholder.com/160x112/e9d5ff/9333ea?text=Architecture',
    },
    {
      id: '3',
      title: 'Bầu trời hoàng hôn',
      image: 'https://via.placeholder.com/160x112/fecaca/dc2626?text=Sunset',
    },
  ];

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Background Decorations */}
      <View style={styles.backgroundDecorations}>
        <LinearGradient
          colors={[theme.colors.primary + '20', theme.colors.primary + '10', 'transparent']}
          style={styles.topGradient}
        />
        <View style={styles.floatingBlob} />
      </View>

      {/* Sticky Header */}
      <BlurView
        style={styles.stickyHeader}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(246, 247, 248, 0.8)"
      >
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={theme.colors.onBackground} />
        </TouchableOpacity>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleBookmark}
          >
            <Icon 
              name={isBookmarked ? "bookmark" : "bookmark-border"} 
              size={24} 
              color={isBookmarked ? theme.colors.primary : theme.colors.onBackground} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="share" size={24} color={theme.colors.onBackground} />
          </TouchableOpacity>
        </View>
      </BlurView>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Image & Title Section */}
        <View style={styles.headerSection}>
          {/* Main Image */}
          <Surface style={styles.imageContainer} elevation={4}>
            <View style={styles.imageOverlay} />
            <Surface style={styles.categoryBadge} elevation={0}>
              <Text style={styles.categoryText}>NGHỆ THUẬT</Text>
            </Surface>
            <View style={styles.imagePlaceholder}>
              <Icon name="image" size={80} color="rgba(255, 255, 255, 0.7)" />
            </View>
          </Surface>

          {/* Title */}
          <Text style={styles.mainTitle}>
            Khám phá Tối giản:{'\n'}
            <Text style={styles.titleAccent}>Sự tĩnh lặng số</Text>
          </Text>

          {/* Author & Stats */}
          <View style={styles.authorSection}>
            <View style={styles.authorInfo}>
              <Avatar.Image
                size={40}
                source={{ uri: 'https://via.placeholder.com/40x40/2b8cee/ffffff?text=AD' }}
                style={styles.authorAvatar}
              />
              <View style={styles.authorDetails}>
                <Text style={styles.authorName}>Alex Doe</Text>
                <Text style={styles.publishTime}>2 giờ trước</Text>
              </View>
            </View>
            <Surface style={styles.readTimeBadge} elevation={0}>
              <Icon name="schedule" size={16} color={theme.colors.primary} />
              <Text style={styles.readTimeText}>5 phút đọc</Text>
            </Surface>
          </View>
        </View>

        {/* Content Body */}
        <View style={styles.contentBody}>
          {/* Lead Paragraph */}
          <Text style={styles.leadParagraph}>
            Chủ nghĩa tối giản không chỉ là một phong cách nghệ thuật, mà còn là một tư duy sống. 
            Trong kỷ nguyên số bùng nổ thông tin, việc tìm về những đường nét đơn giản.
          </Text>

          {/* Regular Text */}
          <Text style={styles.bodyText}>
            Màu sắc nhẹ nhàng giúp tâm hồn ta trở nên tĩnh lặng hơn. Khi chúng ta loại bỏ những chi tiết thừa thãi, 
            chúng ta bắt đầu nhìn thấy bản chất thực sự của sự vật. Đó là lúc vẻ đẹp hiện lên rõ ràng nhất, 
            không cần sự ồn ào hay phô trương.
          </Text>

          {/* Pull Quote */}
          <View style={styles.quoteContainer}>
            <View style={styles.quoteAccent} />
            <Text style={styles.quoteText}>
              "Tối giản không phải là sở hữu ít hơn, mà là nhường chỗ cho những điều ý nghĩa hơn."
            </Text>
          </View>

          <Text style={styles.bodyText}>
            Trong thiết kế giao diện hiện đại, khoảng trắng (white space) đóng vai trò như nhịp thở. 
            Nó dẫn dắt mắt nhìn và tạo ra sự cân bằng cần thiết. Giới trẻ ngày nay đang dần chuyển dịch 
            từ xu hướng tiêu dùng nhanh sang việc trân trọng những trải nghiệm tinh tế.
          </Text>

          {/* Image Grid */}
          <View style={styles.imageGrid}>
            <View style={styles.imageGridColumn}>
              <View style={[styles.gridImage, styles.gridImageOffset]}>
                <Icon name="image" size={40} color="#e5e7eb" />
              </View>
            </View>
            <View style={styles.imageGridColumn}>
              <View style={styles.gridImage}>
                <Icon name="image" size={40} color="#e5e7eb" />
              </View>
            </View>
          </View>

          {/* Section Header */}
          <View style={styles.sectionHeader}>
            <View style={styles.sectionDot} />
            <Text style={styles.sectionTitle}>Kết nối với thiên nhiên</Text>
          </View>

          <Text style={styles.bodyText}>
            Sự trừu tượng trong nghệ thuật số thường lấy cảm hứng từ những hình thái tự nhiên: 
            dòng nước chảy, vân gỗ, hay sự chuyển biến của ánh sáng. Điều này giúp công nghệ 
            trở nên mềm mại và gần gũi hơn với con người.
          </Text>

          {/* Video Placeholder */}
          <TouchableOpacity style={styles.videoContainer}>
            <LinearGradient
              colors={[theme.colors.primary + '40', '#9C27B0' + '40']}
              style={styles.videoOverlay}
            />
            <View style={styles.videoPlaceholder}>
              <Icon name="image" size={60} color="rgba(255, 255, 255, 0.8)" />
            </View>
            <Surface style={styles.playButton} elevation={4}>
              <Icon name="play-arrow" size={32} color="white" />
            </Surface>
          </TouchableOpacity>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {['#Minimalism', '#Art', '#Lifestyle'].map((tag, index) => (
              <Surface key={index} style={styles.tag} elevation={0}>
                <Text style={styles.tagText}>{tag}</Text>
              </Surface>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Related Content */}
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>BÀI VIẾT LIÊN QUAN</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.relatedList}
              snapToInterval={180}
              decelerationRate="fast"
            >
              {relatedContent.map((item) => (
                <TouchableOpacity key={item.id} style={styles.relatedItem}>
                  <View style={styles.relatedImage}>
                    <Icon name="image" size={30} color="#e5e7eb" />
                  </View>
                  <Text style={styles.relatedItemTitle}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Floating Interaction Bar */}
      <View style={styles.floatingBar}>
        <Surface style={styles.interactionBar} elevation={8}>
          <View style={styles.interactionGroup}>
            <TouchableOpacity onPress={handleLike} style={styles.interactionButton}>
              <Icon 
                name={isLiked ? "favorite" : "favorite-border"} 
                size={24} 
                color={isLiked ? "#ef4444" : "#6b7280"} 
              />
            </TouchableOpacity>
            <Text style={styles.interactionCount}>{likeCount > 999 ? '1.2k' : likeCount}</Text>
          </View>
          
          <View style={styles.interactionDivider} />
          
          <View style={styles.interactionGroup}>
            <TouchableOpacity style={styles.interactionButton}>
              <Icon name="chat-bubble-outline" size={24} color="#6b7280" />
            </TouchableOpacity>
            <Text style={styles.interactionCount}>48</Text>
          </View>
          
          <TouchableOpacity style={styles.addButton}>
            <Icon name="add" size={20} color="white" />
          </TouchableOpacity>
        </Surface>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  backgroundDecorations: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
  },
  floatingBlob: {
    position: 'absolute',
    top: 80,
    right: -80,
    width: 256,
    height: 256,
    backgroundColor: theme.colors.primary + '20',
    borderRadius: 128,
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 40,
    paddingBottom: 16,
    zIndex: 50,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 80 : 100,
    paddingBottom: 24,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 4/3,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    position: 'relative',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    zIndex: 10,
  },
  categoryBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    zIndex: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 1,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e5e7eb',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.colors.onBackground,
    lineHeight: 34,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  titleAccent: {
    color: theme.colors.primary,
  },
  authorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    marginVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.primary + '30',
    borderStyle: 'dashed',
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  authorAvatar: {
    backgroundColor: '#e5e7eb',
  },
  authorDetails: {
    gap: 2,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.onBackground,
  },
  publishTime: {
    fontSize: 12,
    color: '#6b7280',
  },
  readTimeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: theme.colors.primary + '20',
    borderRadius: 20,
  },
  readTimeText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  contentBody: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  leadParagraph: {
    fontSize: 18,
    fontWeight: '500',
    color: theme.colors.onBackground,
    lineHeight: 28,
    marginBottom: 24,
  },
  bodyText: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 26,
    marginBottom: 24,
  },
  quoteContainer: {
    flexDirection: 'row',
    paddingVertical: 32,
    marginVertical: 24,
    position: 'relative',
  },
  quoteAccent: {
    width: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
    marginRight: 24,
  },
  quoteText: {
    flex: 1,
    fontSize: 20,
    fontStyle: 'italic',
    color: theme.colors.onBackground,
    lineHeight: 30,
  },
  imageGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  imageGridColumn: {
    flex: 1,
    gap: 12,
  },
  gridImage: {
    aspectRatio: 3/4,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  gridImageOffset: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.onBackground,
  },
  videoContainer: {
    width: '100%',
    height: 192,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 32,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  videoPlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 32,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 16,
  },
  relatedSection: {
    marginTop: 16,
  },
  relatedTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9ca3af',
    letterSpacing: 2,
    marginBottom: 16,
  },
  relatedList: {
    paddingRight: 20,
  },
  relatedItem: {
    width: 160,
    marginRight: 16,
  },
  relatedImage: {
    width: '100%',
    height: 112,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  relatedItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.onBackground,
    lineHeight: 18,
  },
  floatingBar: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    transform: [{ translateX: -screenWidth * 0.4 }],
    zIndex: 50,
  },
  interactionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  interactionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginRight: 16,
  },
  interactionButton: {
    padding: 4,
  },
  interactionCount: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.onBackground,
  },
  interactionDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#e5e7eb',
    marginRight: 16,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
});
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
  Image,
} from 'react-native';
import {
  Text,
  Surface,
  Avatar,
  ProgressBar,
} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../stores/authStore';
import { useTaskStore } from '../stores/taskStore';
import { dashboardAPI } from '../services/api';
import { theme } from '../theme';

const heroPlannerImg = require('../assets/hero-planner.jpg');
const onboardingStudyImg = require('../assets/onboarding-study.jpg');

const { width: screenWidth } = Dimensions.get('window');

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  backgroundColor: string;
  onPress: () => void;
}

interface RecommendationCard {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  timeAgo: string;
  image: string;
}

interface StatItem {
  id: string;
  title: string;
  description: string;
  progress: number;
  icon: string;
  color: string;
  backgroundColor: string;
}

interface Props {
  navigation: any;
}

export default function DashboardScreen({ navigation }: Props) {
  const { user } = useAuthStore();
  const { tasks, fetchTasks } = useTaskStore();
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    fetchTasks();
    dashboardAPI
      .getSummary()
      .then((res) => setSummary(res.data))
      .catch(() => {});
  }, []);

  const taskStats = summary?.taskStats || {
    todo: tasks.filter((t) => t.status === 'todo').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    cancelled: 0,
  };
  const totalTasks =
    taskStats.todo + taskStats['in-progress'] + taskStats.completed + taskStats.cancelled;
  const taskProgress = totalTasks > 0 ? Math.round((taskStats.completed / totalTasks) * 100) : 0;

  const activePlan = summary?.activePlan;
  const currentGoal = activePlan
    ? {
        title: activePlan.title,
        progress:
          activePlan.progress?.totalSessions > 0
            ? Math.round(
                (activePlan.progress.completedSessions / activePlan.progress.totalSessions) * 100
              )
            : 0,
        remaining: `${Math.max(
          0,
          (activePlan.progress?.totalSessions || 0) - (activePlan.progress?.completedSessions || 0)
        )} phiên học`,
      }
    : {
        title: 'Tổng quan công việc',
        progress: taskProgress,
        remaining: `${taskStats.todo + taskStats['in-progress']} việc còn lại`,
      };

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Thêm mới',
      icon: 'add',
      color: '#ea580c',
      backgroundColor: '#fed7aa',
      onPress: () => navigation.navigate('Tasks'),
    },
    {
      id: '2',
      title: 'Kế hoạch học',
      icon: 'school',
      color: '#6200EE',
      backgroundColor: '#ede9fe',
      onPress: () => navigation.navigate('Study'),
    },
    {
      id: '3',
      title: 'Khám phá',
      icon: 'explore',
      color: '#0d9488',
      backgroundColor: '#ccfbf1',
      onPress: () => navigation.navigate('Explore'),
    },
    {
      id: '4',
      title: 'Thống kê',
      icon: 'assessment',
      color: '#e11d48',
      backgroundColor: '#fecdd3',
      onPress: () => navigation.navigate('Stats'),
    },
  ];

  const recommendations: any[] = [
    {
      id: '1',
      title: 'Khám phá lộ trình học tập mẫu',
      description: 'Áp dụng nhanh lộ trình IELTS 30 ngày & Deep Work Pomodoro.',
      category: 'Gợi ý',
      categoryColor: '#6200EE',
      timeAgo: 'Nổi bật',
      image: heroPlannerImg,
    },
    {
      id: '2',
      title: 'Theo dõi phiên học mỗi ngày',
      description: 'Chia nhỏ bài học thành các phiên 45–60 phút để tăng tập trung.',
      category: 'Học tập',
      categoryColor: '#146251',
      timeAgo: 'Phương pháp',
      image: onboardingStudyImg,
    },
  ];

  const studySummary = summary?.studySummary || {
    completedSessions: 0,
    totalSessions: 0,
    studiedMinutes: 0,
  };
  const studyProgress =
    studySummary.totalSessions > 0
      ? Math.round((studySummary.completedSessions / studySummary.totalSessions) * 100)
      : 0;

  const todayStats: StatItem[] = [
    {
      id: '1',
      title: 'Công việc hoàn thành',
      description: `${taskStats.completed} / ${totalTasks} công việc`,
      progress: taskProgress,
      icon: 'check-circle',
      color: '#146251',
      backgroundColor: '#dcfce7',
    },
    {
      id: '2',
      title: 'Thời gian học tập',
      description: `${studySummary.studiedMinutes} phút · ${studySummary.completedSessions}/${studySummary.totalSessions} phiên`,
      progress: studyProgress,
      icon: 'school',
      color: '#6200EE',
      backgroundColor: '#ede9fe',
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Chào buổi sáng,';
    if (hour < 18) return 'Chào buổi chiều,';
    return 'Chào buổi tối,';
  };

  const renderQuickAction = ({ item }: { item: QuickAction }) => (
    <TouchableOpacity
      style={styles.quickActionItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <Surface
        style={[
          styles.quickActionIcon,
          { backgroundColor: item.backgroundColor },
        ]}
        elevation={1}
      >
        <Icon name={item.icon} size={28} color={item.color} />
      </Surface>
      <Text style={styles.quickActionText}>{item.title}</Text>
    </TouchableOpacity>
  );

  const renderRecommendation = ({ item }: { item: any }) => (
    <Surface style={styles.recommendationCard} elevation={1}>
      <Image
        source={item.image}
        style={styles.recommendationImage}
        resizeMode="cover"
      />
      <View style={styles.recommendationContent}>
        <View style={styles.recommendationMeta}>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: item.categoryColor + '20' },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                { color: item.categoryColor },
              ]}
            >
              {item.category.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.timeAgo}>• {item.timeAgo}</Text>
        </View>
        <Text style={styles.recommendationTitle}>{item.title}</Text>
        <Text style={styles.recommendationDescription}>
          {item.description}
        </Text>
      </View>
    </Surface>
  );

  const renderStatItem = ({ item }: { item: StatItem }) => (
    <Surface style={styles.statItem} elevation={1}>
      <Surface
        style={[
          styles.statIcon,
          { backgroundColor: item.backgroundColor },
        ]}
        elevation={0}
      >
        <Icon name={item.icon} size={24} color={item.color} />
      </Surface>
      <View style={styles.statContent}>
        <Text style={styles.statTitle}>{item.title}</Text>
        <Text style={styles.statDescription}>{item.description}</Text>
      </View>
      <View style={styles.statProgress}>
        <Text style={styles.statPercentage}>{item.progress}%</Text>
      </View>
    </Surface>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Background Decorative Elements */}
      <View style={styles.backgroundDecorations}>
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />
        <View style={[styles.blob, styles.blob3]} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Avatar.Text
                size={48}
                label={user?.name?.charAt(0).toUpperCase() || 'U'}
                style={styles.avatar}
              />
              <View style={styles.onlineIndicator} />
            </View>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name || 'Người dùng'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications" size={24} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Hero Card */}
        <View style={styles.heroContainer}>
          <LinearGradient
            colors={['#4facfe', '#00f2fe']}
            style={styles.heroCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {/* Decorative Elements */}
            <View style={styles.heroDecorations}>
              <View style={[styles.heroBlob, styles.heroBlob1]} />
              <View style={[styles.heroBlob, styles.heroBlob2]} />
            </View>
            
            <View style={styles.heroContent}>
              <View style={styles.heroHeader}>
                <View style={styles.heroTextContainer}>
                  <Text style={styles.heroSubtitle}>MỤC TIÊU NGÀY MỚI</Text>
                  <Text style={styles.heroTitle}>{currentGoal.title}</Text>
                </View>
                <Surface style={styles.dayBadge} elevation={0}>
                  <Text style={styles.dayText}>Thứ Hai</Text>
                </Surface>
              </View>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressText}>
                    {currentGoal.progress}% hoàn thành
                  </Text>
                  <Text style={styles.remainingText}>
                    Còn {currentGoal.remaining}
                  </Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <ProgressBar
                    progress={currentGoal.progress / 100}
                    color="white"
                    style={styles.progressBar}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tiện ích nhanh</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((item: QuickAction) => (
              <View key={item.id}>
                {renderQuickAction({ item })}
              </View>
            ))}
          </View>
        </View>

        {/* Recommendations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Dành cho bạn</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllButton}>Xem tất cả</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={recommendations}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('ContentDetail', { content: item })}
              >
                {renderRecommendation({ item })}
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendationsList}
            snapToInterval={280}
            decelerationRate="fast"
          />
        </View>

        {/* Today's Stats */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={styles.sectionTitle}>Thống kê hôm nay</Text>
          <View style={styles.statsContainer}>
            {todayStats.map((item: StatItem) => (
              <View key={item.id}>
                {renderStatItem({ item })}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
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
  blob: {
    position: 'absolute',
    borderRadius: 1000,
    opacity: 0.1,
  },
  blob1: {
    top: '-10%',
    right: '-10%',
    width: '50%',
    height: '40%',
    backgroundColor: theme.colors.primary,
  },
  blob2: {
    top: '20%',
    left: '-10%',
    width: '40%',
    height: '40%',
    backgroundColor: '#9C27B0',
  },
  blob3: {
    bottom: '10%',
    right: '10%',
    width: '60%',
    height: '30%',
    backgroundColor: '#14b8a6',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, // Space for bottom navigation
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 24 : 40,
    paddingBottom: 8,
    zIndex: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: theme.colors.primary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    backgroundColor: '#10b981',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'white',
  },
  greetingContainer: {
    gap: 2,
  },
  greeting: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.onBackground,
    letterSpacing: -0.3,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  heroContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    zIndex: 10,
  },
  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    minHeight: 180,
    position: 'relative',
  },
  heroDecorations: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroBlob: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 1000,
  },
  heroBlob1: {
    bottom: -40,
    right: -40,
    width: 160,
    height: 160,
  },
  heroBlob2: {
    top: 40,
    left: -40,
    width: 128,
    height: 128,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  heroContent: {
    padding: 24,
    paddingTop: 32,
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 10,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroTextContainer: {
    gap: 4,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  heroTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  dayBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  dayText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  progressContainer: {
    marginTop: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  progressText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  remainingText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
  },
  progressBarContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 4,
    height: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    zIndex: 10,
  },
  lastSection: {
    paddingBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.onBackground,
    marginBottom: 16,
  },
  seeAllButton: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  quickActionIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  recommendationsList: {
    paddingRight: 24,
  },
  recommendationCard: {
    width: 260,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  recommendationImage: {
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendationContent: {
    padding: 16,
  },
  recommendationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  timeAgo: {
    fontSize: 12,
    color: '#9ca3af',
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.onSurface,
    marginBottom: 4,
    lineHeight: 20,
  },
  recommendationDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 18,
  },
  statsContainer: {
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statContent: {
    flex: 1,
  },
  statTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.onSurface,
    marginBottom: 2,
  },
  statDescription: {
    fontSize: 12,
    color: '#6b7280',
  },
  statProgress: {
    alignItems: 'flex-end',
  },
  statPercentage: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.primary,
  },
});
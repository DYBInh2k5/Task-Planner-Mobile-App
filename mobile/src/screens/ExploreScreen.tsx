import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import {
  Text,
  Surface,
  Searchbar,
  Button,
  Chip,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { studyPlanAPI } from '../services/api';
import { useTaskStore } from '../stores/taskStore';
import { theme } from '../theme';

interface ExploreTemplate {
  id: string;
  kind: 'study' | 'task';
  title: string;
  subtitle: string;
  tag: string;
  icon: string;
  color: string;
  payload: any;
}

const TEMPLATES: ExploreTemplate[] = [
  {
    id: 'tpl-ielts',
    kind: 'study',
    title: 'Lộ trình ôn IELTS 30 ngày',
    subtitle: 'Mục tiêu 90 phút/ngày · Nghe, Đọc, Viết, Nói',
    tag: 'Học tập',
    icon: 'school',
    color: '#3b82f6',
    payload: {
      title: 'Ôn thi IELTS 30 ngày',
      subject: 'Tiếng Anh',
      dailyGoal: 90,
      description: 'Kế hoạch luyện 4 kỹ năng IELTS mỗi ngày',
    },
  },
  {
    id: 'tpl-rn',
    kind: 'study',
    title: 'Làm chủ React Native & TypeScript',
    subtitle: 'Mục tiêu 60 phút/ngày · UI, Navigation, API',
    tag: 'Lập trình',
    icon: 'code',
    color: '#8b5cf6',
    payload: {
      title: 'Thực hành React Native 14 ngày',
      subject: 'Mobile Development',
      dailyGoal: 60,
      description: 'Xây dựng ứng dụng hoàn chỉnh với Zustand và REST API',
    },
  },
  {
    id: 'tpl-pomodoro',
    kind: 'task',
    title: 'Phiên tập trung Pomodoro (50 phút)',
    subtitle: 'Ưu tiên cao · Hoàn thành 1 đầu việc quan trọng nhất hôm nay',
    tag: 'Năng suất',
    icon: 'timer',
    color: '#f59e0b',
    payload: {
      title: 'Deep Work: Hoàn thành mục tiêu ưu tiên số 1',
      priority: 'high',
      category: 'work',
      estimatedTime: 50,
    },
  },
  {
    id: 'tpl-health',
    kind: 'task',
    title: 'Thói quen vận động 30 phút',
    subtitle: 'Sức khỏe · Chạy bộ hoặc giãn cơ cuối ngày',
    tag: 'Sức khỏe',
    icon: 'fitness-center',
    color: '#10b981',
    payload: {
      title: 'Tập thể dục / đi bộ 30 phút',
      priority: 'medium',
      category: 'health',
      estimatedTime: 30,
    },
  },
];

export default function ExploreScreen({ navigation }: { navigation: any }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const { createTask } = useTaskStore();

  const filteredTemplates = TEMPLATES.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApplyTemplate = async (item: ExploreTemplate) => {
    setLoadingId(item.id);
    try {
      if (item.kind === 'task') {
        await createTask(item.payload);
        Alert.alert('Thành công', `Đã thêm công việc "${item.payload.title}"`, [
          { text: 'Xem Công việc', onPress: () => navigation.navigate('Tasks') },
          { text: 'Đóng' },
        ]);
      } else {
        const startDate = new Date();
        const endDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
        await studyPlanAPI.createStudyPlan({
          ...item.payload,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        });
        Alert.alert('Thành công', `Đã tạo kế hoạch "${item.payload.title}"`, [
          { text: 'Xem Kế hoạch', onPress: () => navigation.navigate('Study') },
          { text: 'Đóng' },
        ]);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể áp dụng mẫu này. Vui lòng thử lại.');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Khám phá</Text>
          <Text style={styles.headerSubtitle}>
            Mẫu kế hoạch học tập & thói quen hiệu quả
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Tìm mẫu kế hoạch, chủ đề..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
          />
        </View>

        <View style={styles.listContainer}>
          {filteredTemplates.map((item) => (
            <Surface key={item.id} style={styles.card} elevation={1}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                  <Icon name={item.icon} size={24} color={item.color} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <View style={styles.cardFooter}>
                <Chip mode="outlined" style={styles.tagChip}>
                  {item.tag}
                </Chip>
                <Button
                  mode="contained"
                  loading={loadingId === item.id}
                  disabled={loadingId !== null}
                  onPress={() => handleApplyTemplate(item)}
                >
                  Áp dụng mẫu
                </Button>
              </View>
            </Surface>
          ))}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 24 : 40,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.onBackground,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  searchBar: {
    elevation: 2,
  },
  listContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.onSurface,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagChip: {
    alignSelf: 'center',
  },
});

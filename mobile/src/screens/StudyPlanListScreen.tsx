import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  FAB,
  Card,
  Title,
  Paragraph,
  ProgressBar,
  IconButton,
  Searchbar,
} from 'react-native-paper';
import { studyPlanAPI } from '../services/api';
import { theme } from '../theme';

interface StudyPlan {
  id: number;
  title: string;
  description: string;
  subject: string;
  startDate: string;
  endDate: string;
  dailyGoal: number;
  progress: {
    totalSessions: number;
    completedSessions: number;
    totalMinutes: number;
    studiedMinutes: number;
  };
  status: string;
}

interface Props {
  navigation: any;
}

export default function StudyPlanListScreen({ navigation }: Props) {
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadStudyPlans();
  }, []);

  const loadStudyPlans = async () => {
    setIsLoading(true);
    try {
      const response = await studyPlanAPI.getStudyPlans();
      setStudyPlans(response.data.studyPlans);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải danh sách kế hoạch học tập');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePlan = (plan: StudyPlan) => {
    Alert.alert(
      'Xóa kế hoạch',
      `Bạn có chắc muốn xóa "${plan.title}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await studyPlanAPI.deleteStudyPlan(plan.id);
              loadStudyPlans();
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa kế hoạch');
            }
          },
        },
      ]
    );
  };

  const getProgressPercentage = (progress: any) => {
    if (progress.totalSessions === 0) return 0;
    return progress.completedSessions / progress.totalSessions;
  };

  const filteredPlans = studyPlans.filter(plan =>
    plan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plan.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStudyPlan = ({ item }: { item: StudyPlan }) => (
    <Card
      style={styles.planCard}
      onPress={() => navigation.navigate('StudyPlanDetail', { plan: item })}
    >
      <Card.Content>
        <View style={styles.planHeader}>
          <View style={styles.planInfo}>
            <Title style={styles.planTitle}>{item.title}</Title>
            <Paragraph style={styles.subject}>{item.subject}</Paragraph>
          </View>
          <IconButton
            icon="delete"
            size={20}
            onPress={() => handleDeletePlan(item)}
          />
        </View>
        
        {item.description && (
          <Paragraph style={styles.description}>
            {item.description}
          </Paragraph>
        )}
        
        <View style={styles.progressContainer}>
          <View style={styles.progressInfo}>
            <Paragraph style={styles.progressText}>
              Tiến độ: {item.progress.completedSessions}/{item.progress.totalSessions} phiên
            </Paragraph>
            <Paragraph style={styles.progressText}>
              {Math.round(getProgressPercentage(item.progress) * 100)}%
            </Paragraph>
          </View>
          <ProgressBar
            progress={getProgressPercentage(item.progress)}
            color={theme.colors.primary}
            style={styles.progressBar}
          />
        </View>
        
        <View style={styles.planMeta}>
          <Paragraph style={styles.metaText}>
            Mục tiêu: {item.dailyGoal} phút/ngày
          </Paragraph>
          <Paragraph style={styles.metaText}>
            Đã học: {item.progress.studiedMinutes} phút
          </Paragraph>
        </View>
        
        <View style={styles.dateContainer}>
          <Paragraph style={styles.dateText}>
            {new Date(item.startDate).toLocaleDateString('vi-VN')} - {new Date(item.endDate).toLocaleDateString('vi-VN')}
          </Paragraph>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Tìm kiếm kế hoạch học tập..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={filteredPlans}
        renderItem={renderStudyPlan}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadStudyPlans} />
        }
        contentContainerStyle={styles.listContainer}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('StudyPlanDetail', { isNew: true })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchbar: {
    margin: 16,
  },
  listContainer: {
    padding: 16,
  },
  planCard: {
    marginBottom: 12,
    elevation: 2,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  planInfo: {
    flex: 1,
  },
  planTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  subject: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  description: {
    marginTop: 8,
    color: theme.colors.text,
  },
  progressContainer: {
    marginTop: 12,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 12,
    color: theme.colors.text,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  planMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  metaText: {
    fontSize: 12,
    color: theme.colors.text,
  },
  dateContainer: {
    marginTop: 8,
  },
  dateText: {
    fontSize: 12,
    color: theme.colors.text,
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});
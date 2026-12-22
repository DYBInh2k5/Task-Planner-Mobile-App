import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  RefreshControl,
} from 'react-native';
import {
  Text,
  Surface,
  ProgressBar,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { taskAPI, studyPlanAPI } from '../services/api';
import { theme } from '../theme';

export default function StatsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [taskStats, setTaskStats] = useState({
    todo: 0,
    'in-progress': 0,
    completed: 0,
    cancelled: 0,
  });
  const [studySummary, setStudySummary] = useState({
    totalPlans: 0,
    studiedMinutes: 0,
    totalMinutes: 0,
    completedSessions: 0,
    totalSessions: 0,
  });

  const loadStats = useCallback(async () => {
    setRefreshing(true);
    try {
      const [taskRes, planRes] = await Promise.all([
        taskAPI.getTaskStats(),
        studyPlanAPI.getStudyPlans({ limit: 50 }),
      ]);

      if (taskRes?.data) {
        setTaskStats(taskRes.data);
      }

      const plans = planRes?.data?.studyPlans || [];
      const summary = plans.reduce(
        (acc: any, plan: any) => {
          const p = plan.progress || {};
          acc.totalPlans += 1;
          acc.studiedMinutes += p.studiedMinutes || 0;
          acc.totalMinutes += p.totalMinutes || 0;
          acc.completedSessions += p.completedSessions || 0;
          acc.totalSessions += p.totalSessions || 0;
          return acc;
        },
        {
          totalPlans: 0,
          studiedMinutes: 0,
          totalMinutes: 0,
          completedSessions: 0,
          totalSessions: 0,
        }
      );
      setStudySummary(summary);
    } catch (error) {
      // Keep last known stats when offline
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const totalTasks =
    taskStats.todo +
    taskStats['in-progress'] +
    taskStats.completed +
    taskStats.cancelled;
  const taskRatio = totalTasks > 0 ? taskStats.completed / totalTasks : 0;
  const studyRatio =
    studySummary.totalSessions > 0
      ? studySummary.completedSessions / studySummary.totalSessions
      : 0;
  const studiedHours = (studySummary.studiedMinutes / 60).toFixed(1);

  const statCards = [
    {
      title: 'Công việc hoàn thành',
      value: `${taskStats.completed}/${totalTasks}`,
      percentage: taskRatio,
      icon: 'assignment-turned-in',
      color: '#10b981',
    },
    {
      title: 'Thời gian học tập đã hoàn thành',
      value: `${studiedHours} giờ (${studySummary.studiedMinutes} phút)`,
      percentage: studyRatio,
      icon: 'school',
      color: '#3b82f6',
    },
    {
      title: 'Phiên học hoàn thành',
      value: `${studySummary.completedSessions}/${studySummary.totalSessions}`,
      percentage: studyRatio,
      icon: 'flag',
      color: '#f59e0b',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadStats} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Thống kê</Text>
          <Text style={styles.headerSubtitle}>
            Số liệu đồng bộ trực tiếp từ tài khoản của bạn
          </Text>
        </View>

        <View style={styles.statsContainer}>
          {statCards.map((stat, index) => (
            <Surface key={index} style={styles.statCard} elevation={1}>
              <View style={styles.statHeader}>
                <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                  <Icon name={stat.icon} size={24} color={stat.color} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={styles.statTitle}>{stat.title}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                </View>
              </View>
              <View style={styles.progressContainer}>
                <ProgressBar
                  progress={stat.percentage}
                  color={stat.color}
                  style={styles.progressBar}
                />
                <Text style={styles.percentageText}>
                  {Math.round(stat.percentage * 100)}%
                </Text>
              </View>
            </Surface>
          ))}
        </View>

        <Surface style={styles.breakdownCard} elevation={1}>
          <Text style={styles.breakdownTitle}>Chi tiết trạng thái công việc</Text>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Chưa làm (Todo)</Text>
            <Text style={styles.breakdownCount}>{taskStats.todo}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Đang làm (In Progress)</Text>
            <Text style={styles.breakdownCount}>{taskStats['in-progress']}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Hoàn thành (Completed)</Text>
            <Text style={styles.breakdownCount}>{taskStats.completed}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Số kế hoạch học tập</Text>
            <Text style={styles.breakdownCount}>{studySummary.totalPlans}</Text>
          </View>
        </Surface>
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
    paddingBottom: 16,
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
  statsContainer: {
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.onSurface,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.onSurface,
    minWidth: 40,
    textAlign: 'right',
  },
  breakdownCard: {
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'white',
    gap: 10,
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.onSurface,
    marginBottom: 4,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  breakdownCount: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.onSurface,
  },
});

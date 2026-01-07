import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import {
  Text,
  Surface,
  ProgressBar,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../theme';

export default function StatsScreen() {
  const mockStats = [
    {
      title: 'Công việc hoàn thành',
      value: '12/15',
      percentage: 0.8,
      icon: 'assignment-turned-in',
      color: '#10b981',
    },
    {
      title: 'Thời gian học tập',
      value: '4.5 giờ',
      percentage: 0.75,
      icon: 'school',
      color: '#3b82f6',
    },
    {
      title: 'Mục tiêu tuần',
      value: '6/8',
      percentage: 0.75,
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
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Thống kê</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {mockStats.map((stat, index) => (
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

        {/* Placeholder for more stats */}
        <Surface style={styles.placeholderCard} elevation={1}>
          <Icon name="bar-chart" size={48} color={theme.colors.primary} />
          <Text style={styles.placeholderTitle}>Thêm thống kê chi tiết</Text>
          <Text style={styles.placeholderText}>
            Biểu đồ và phân tích chi tiết sẽ được bổ sung trong phiên bản tiếp theo
          </Text>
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
    fontSize: 20,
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
  placeholderCard: {
    margin: 24,
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.onSurface,
    marginTop: 16,
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
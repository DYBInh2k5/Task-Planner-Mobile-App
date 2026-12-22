import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  IconButton,
  Divider,
} from 'react-native-paper';
import { useTaskStore, Task } from '../stores/taskStore';
import { theme } from '../theme';
import TaskFormModal from '../components/TaskFormModal';

interface Props {
  route: any;
  navigation: any;
}

export default function TaskDetailScreen({ route, navigation }: Props) {
  const { task } = route.params;
  const { updateTask, deleteTask } = useTaskStore();
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task>(task);

  const handleStatusChange = async (newStatus: Task['status']) => {
    try {
      await updateTask(currentTask.id, { status: newStatus });
      setCurrentTask({ ...currentTask, status: newStatus });
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Xóa công việc',
      `Bạn có chắc muốn xóa "${currentTask.title}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(currentTask.id);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa công việc');
            }
          },
        },
      ]
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return theme.colors.error;
      case 'high': return '#FF9800';
      case 'medium': return theme.colors.warning;
      case 'low': return theme.colors.success;
      default: return theme.colors.primary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'todo': return 'Chưa làm';
      case 'in-progress': return 'Đang làm';
      case 'completed': return 'Hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  const statusOptions = [
    { key: 'todo', label: 'Chưa làm', color: theme.colors.text },
    { key: 'in-progress', label: 'Đang làm', color: theme.colors.info },
    { key: 'completed', label: 'Hoàn thành', color: theme.colors.success },
    { key: 'cancelled', label: 'Đã hủy', color: theme.colors.error },
  ];

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Title style={styles.title}>{currentTask.title}</Title>
            <View style={styles.actions}>
              <IconButton
                icon="pencil"
                onPress={() => setShowEditModal(true)}
              />
              <IconButton
                icon="delete"
                onPress={handleDelete}
              />
            </View>
          </View>

          {currentTask.description && (
            <>
              <Paragraph style={styles.description}>
                {currentTask.description}
              </Paragraph>
              <Divider style={styles.divider} />
            </>
          )}

          <View style={styles.metaContainer}>
            <View style={styles.metaRow}>
              <Paragraph style={styles.metaLabel}>Độ ưu tiên:</Paragraph>
              <Chip
                mode="outlined"
                textStyle={{ color: getPriorityColor(currentTask.priority) }}
                style={[styles.metaChip, { borderColor: getPriorityColor(currentTask.priority) }]}
              >
                {currentTask.priority.toUpperCase()}
              </Chip>
            </View>

            <View style={styles.metaRow}>
              <Paragraph style={styles.metaLabel}>Danh mục:</Paragraph>
              <Chip mode="outlined" style={styles.metaChip}>
                {currentTask.category}
              </Chip>
            </View>

            <View style={styles.metaRow}>
              <Paragraph style={styles.metaLabel}>Thời gian ước tính:</Paragraph>
              <Paragraph>{currentTask.estimatedTime} phút</Paragraph>
            </View>

            {currentTask.dueDate && (
              <View style={styles.metaRow}>
                <Paragraph style={styles.metaLabel}>Hạn hoàn thành:</Paragraph>
                <Paragraph style={styles.dueDate}>
                  {new Date(currentTask.dueDate).toLocaleDateString('vi-VN')}
                </Paragraph>
              </View>
            )}

            <View style={styles.metaRow}>
              <Paragraph style={styles.metaLabel}>Ngày tạo:</Paragraph>
              <Paragraph>
                {new Date(currentTask.createdAt).toLocaleDateString('vi-VN')}
              </Paragraph>
            </View>

            {currentTask.completedAt && (
              <View style={styles.metaRow}>
                <Paragraph style={styles.metaLabel}>Hoàn thành lúc:</Paragraph>
                <Paragraph>
                  {new Date(currentTask.completedAt).toLocaleDateString('vi-VN')}
                </Paragraph>
              </View>
            )}
          </View>

          <Divider style={styles.divider} />

          <Title style={styles.sectionTitle}>Trạng thái</Title>
          <View style={styles.statusContainer}>
            {statusOptions.map((status) => (
              <Button
                key={status.key}
                mode={currentTask.status === status.key ? 'contained' : 'outlined'}
                onPress={() => handleStatusChange(status.key as Task['status'])}
                style={styles.statusButton}
                buttonColor={currentTask.status === status.key ? status.color : undefined}
              >
                {status.label}
              </Button>
            ))}
          </View>
        </Card.Content>
      </Card>

      <TaskFormModal
        visible={showEditModal}
        onDismiss={() => setShowEditModal(false)}
        onSuccess={() => {
          setShowEditModal(false);
          // Refresh task data
          navigation.goBack();
        }}
        task={currentTask}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    margin: 16,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    fontSize: 20,
    marginRight: 8,
  },
  actions: {
    flexDirection: 'row',
  },
  description: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },
  divider: {
    marginVertical: 16,
  },
  metaContainer: {
    marginVertical: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaLabel: {
    fontWeight: 'bold',
    marginRight: 8,
    minWidth: 120,
  },
  metaChip: {
    height: 28,
  },
  dueDate: {
    color: theme.colors.error,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    marginRight: 8,
    marginBottom: 8,
  },
});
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
  Chip,
  IconButton,
  Searchbar,
  Menu,
  Button,
} from 'react-native-paper';
import { useTaskStore, Task } from '../stores/taskStore';
import { theme } from '../theme';
import TaskFormModal from '../components/TaskFormModal';

interface Props {
  navigation: any;
}

export default function TaskListScreen({ navigation }: Props) {
  const { tasks, isLoading, error, fetchTasks, deleteTask } = useTaskStore();
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [filterStatus]);

  const loadTasks = () => {
    const filters: any = {};
    if (filterStatus) filters.status = filterStatus;
    fetchTasks(filters);
  };

  const handleDeleteTask = (task: Task) => {
    Alert.alert(
      'Xóa công việc',
      `Bạn có chắc muốn xóa "${task.title}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => deleteTask(task.id),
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

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTask = ({ item }: { item: Task }) => (
    <Card
      style={styles.taskCard}
      onPress={() => navigation.navigate('TaskDetail', { task: item })}
    >
      <Card.Content>
        <View style={styles.taskHeader}>
          <Title style={styles.taskTitle}>{item.title}</Title>
          <IconButton
            icon="delete"
            size={20}
            onPress={() => handleDeleteTask(item)}
          />
        </View>
        
        {item.description && (
          <Paragraph style={styles.taskDescription}>
            {item.description}
          </Paragraph>
        )}
        
        <View style={styles.taskMeta}>
          <Chip
            mode="outlined"
            textStyle={{ color: getPriorityColor(item.priority) }}
            style={[styles.chip, { borderColor: getPriorityColor(item.priority) }]}
          >
            {item.priority.toUpperCase()}
          </Chip>
          
          <Chip mode="outlined" style={styles.chip}>
            {getStatusText(item.status)}
          </Chip>
          
          <Chip mode="outlined" style={styles.chip}>
            {item.category}
          </Chip>
        </View>
        
        {item.dueDate && (
          <Paragraph style={styles.dueDate}>
            Hạn: {new Date(item.dueDate).toLocaleDateString('vi-VN')}
          </Paragraph>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Tìm kiếm công việc..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />
      
      <View style={styles.filterContainer}>
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setMenuVisible(true)}
              icon="filter-variant"
            >
              Lọc: {filterStatus || 'Tất cả'}
            </Button>
          }
        >
          <Menu.Item onPress={() => { setFilterStatus(''); setMenuVisible(false); }} title="Tất cả" />
          <Menu.Item onPress={() => { setFilterStatus('todo'); setMenuVisible(false); }} title="Chưa làm" />
          <Menu.Item onPress={() => { setFilterStatus('in-progress'); setMenuVisible(false); }} title="Đang làm" />
          <Menu.Item onPress={() => { setFilterStatus('completed'); setMenuVisible(false); }} title="Hoàn thành" />
        </Menu>
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={loadTasks} />
        }
        contentContainerStyle={styles.listContainer}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setShowModal(true)}
      />

      <TaskFormModal
        visible={showModal}
        onDismiss={() => setShowModal(false)}
        onSuccess={() => {
          setShowModal(false);
          loadTasks();
        }}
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
  filterContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  listContainer: {
    padding: 16,
  },
  taskCard: {
    marginBottom: 12,
    elevation: 2,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    flex: 1,
    fontSize: 16,
  },
  taskDescription: {
    marginTop: 4,
    color: theme.colors.text,
  },
  taskMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 4,
  },
  dueDate: {
    marginTop: 8,
    fontSize: 12,
    color: theme.colors.error,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
  },
});